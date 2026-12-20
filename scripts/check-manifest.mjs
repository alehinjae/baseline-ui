// Valida que baseline.manifest.json não divergiu do código — roda no build.
// Um manifest desatualizado é pior que nenhum: a ponte com o Figma geraria
// componentes que não existem mais ou perderia tokens novos. Seis checagens:
// 1. todo componente do manifest é exportado em src/index.ts (e vice-versa);
// 2. todo token referenciado existe em tokens/ (primitivo ou semântico);
// 3. toda cssClass declarada aparece no CSS do componente;
// 4. todo componente tem regras de uso, e os exemplos citados existem (ADR 0013);
// 5. a versão é a mesma do package.json;
// 6. todo componente tem o caso de texto longo, medido em site/tests (ADR 0017).
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const read = (p) => readFileSync(join(root, p), 'utf8')

const manifest = JSON.parse(read('baseline.manifest.json'))
const errors = []

// 1 — exports de src/index.ts ↔ componentes do manifest
const indexSrc = read('src/index.ts')
const exported = [...indexSrc.matchAll(/export (?:\{ (\w+) \}|\* as (\w+)) from/g)]
  .map((m) => m[1] ?? m[2])
  .filter((name) => /^[A-Z]/.test(name)) // só componentes, não tipos
const manifestNames = Object.keys(manifest.components)
for (const name of manifestNames) {
  if (!exported.includes(name))
    errors.push(`'${name}' está no manifest mas não é exportado em src/index.ts`)
}
for (const name of exported) {
  if (!manifestNames.includes(name))
    errors.push(`'${name}' é exportado em src/index.ts mas não está no manifest`)
}

// 2 — tokens referenciados existem na fonte W3C
function tokenPaths(node, path = []) {
  if ('$value' in node) return [path.join('.')]
  return Object.entries(node)
    .filter(([k]) => !k.startsWith('$'))
    .flatMap(([k, child]) => tokenPaths(child, [...path, k]))
}
const known = new Set([
  ...tokenPaths(JSON.parse(read('tokens/primitives.json'))),
  ...tokenPaths(JSON.parse(read('tokens/semantic.light.json'))),
])
for (const [name, comp] of Object.entries(manifest.components)) {
  for (const token of comp.tokens ?? []) {
    if (!known.has(token)) errors.push(`'${name}' referencia token inexistente: ${token}`)
  }
}

// 3 — classes CSS declaradas existem no CSS do componente
for (const [name, comp] of Object.entries(manifest.components)) {
  const classes = comp.cssClass
    ? [comp.cssClass]
    : Object.values(comp.parts ?? {})
        .map((p) => p.cssClass)
        .filter(Boolean)
  // um componente que não desenha nada, como LocaleProvider, não tem CSS
  if (classes.length === 0) continue
  const css = read(`src/components/${name}/${name}.css`)
  for (const cls of classes) {
    if (!css.includes(`.${cls}`))
      errors.push(`'${name}' declara cssClass '${cls}' que não aparece em ${name}.css`)
  }
}

// 4 — regras de uso (usage) completas e apontando pra coisas que existem
const isText = (v) => typeof v === 'string' && v.trim() !== ''
const listedExamples = new Set()
for (const [name, comp] of Object.entries(manifest.components)) {
  const fail = (msg) => errors.push(`'${name}' ${msg}`)
  const usage = comp.usage
  if (!usage) {
    fail('não tem usage (regras de uso)')
    continue
  }
  if (!isText(usage.summary)) fail('não tem usage.summary')
  if (!usage.useWhen?.length || !usage.useWhen.every(isText)) fail('precisa de usage.useWhen')
  if (!usage.avoidWhen?.length) fail('precisa de usage.avoidWhen')
  for (const a of usage.avoidWhen ?? []) {
    if (!isText(a.when) || !isText(a.instead)) fail('tem avoidWhen sem when ou instead')
    if (a.component && !manifest.components[a.component])
      fail(`indica '${a.component}' em avoidWhen, que não existe`)
  }
  if (!usage.rules?.length) fail('precisa de usage.rules')
  for (const r of usage.rules ?? []) {
    if (!['must', 'should'].includes(r.level) || !isText(r.rule))
      fail('tem regra sem texto ou com level diferente de must/should')
  }
  // quem recebe foco precisa dizer o que o teclado faz
  if (comp.states?.includes('focus-visible') && !usage.keyboard?.length)
    fail('recebe foco mas não descreve usage.keyboard')
  for (const key of usage.keyboard ?? []) {
    if (!isText(key.keys) || !isText(key.action)) fail('tem keyboard sem keys ou action')
  }
  // guide é opcional, mas pela metade engana: ou explica todos os valores, ou nenhum
  for (const [prop, p] of Object.entries(comp.props ?? {})) {
    if (!p.guide) continue
    const missing = p.values.filter((v) => !isText(p.guide[v]))
    const extra = Object.keys(p.guide).filter((v) => !p.values.map(String).includes(v))
    if (missing.length) fail(`não explica ${prop}: ${missing.join(', ')}`)
    if (extra.length) fail(`explica valores que ${prop} não tem: ${extra.join(', ')}`)
  }
  if (!usage.examples?.length) fail('precisa de usage.examples')
  for (const example of usage.examples ?? []) {
    listedExamples.add(example.file)
    if (!isText(example.title)) fail('tem exemplo sem title')
    if (!example.file?.startsWith(`examples/${name}/`))
      fail(`tem exemplo fora de examples/${name}/: ${example.file}`)
    else if (!existsSync(join(root, example.file)))
      fail(`cita exemplo inexistente: ${example.file}`)
  }
}
for (const entry of readdirSync(join(root, 'examples'), { recursive: true })) {
  const file = `examples/${entry.replaceAll('\\', '/')}`
  if (file.endsWith('.tsx') && !listedExamples.has(file))
    errors.push(`${file} não está em nenhum usage.examples do manifest`)
}
for (const { name, instead } of manifest.notAvailable ?? []) {
  if (manifest.components[name]) errors.push(`'${name}' está em notAvailable, mas existe`)
  if (!isText(instead)) errors.push(`'${name}' em notAvailable não diz o que usar`)
}

// 5 — a versão vive em dois arquivos editados à mão
const { version } = JSON.parse(read('package.json'))
if (manifest.version !== version)
  errors.push(`versão ${manifest.version} no manifest, mas ${version} no package.json`)

// 6 — sem o caso, ninguém mediria o componente novo com texto longo e no toque
for (const name of manifestNames) {
  const file = `src/components/${name}/${name}.stress.tsx`
  if (!existsSync(join(root, file))) errors.push(`'${name}' não tem o caso de texto longo: ${file}`)
  else if (!/LONG_(WORD|PHRASE)/.test(read(file)))
    errors.push(`${file} não usa LONG_WORD nem LONG_PHRASE, de src/test/long-content.ts`)
}

if (errors.length) {
  console.error('baseline.manifest.json divergiu do código:')
  for (const e of errors) console.error(`  - ${e}`)
  process.exit(1)
}
console.log(`manifest ok: ${manifestNames.length} componentes conferidos contra src/ e tokens/`)
