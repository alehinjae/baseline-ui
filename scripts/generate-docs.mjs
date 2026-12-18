// Gera docs/components/*.md a partir de baseline.manifest.json — nunca lê
// o .tsx/.css dos componentes, pra não duplicar o que check-manifest.mjs já
// garante consistente (única fonte: o manifest). Os exemplos vêm dos
// arquivos de examples/ que o manifest cita (ADR 0013). Mesma disciplina de
// scripts/build-tokens.mjs: saída marcada "ARQUIVO GERADO", nunca editada
// à mão — rodar o script de novo é a única forma de atualizar.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, unlinkSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import prettier from 'prettier'
import { tokenFile } from './token-source.mjs'

// A saída é formatada com o Prettier antes de gravar — sem isso, rodar
// `npm run build` de novo (que roda este script) produziria markdown cru
// que reprova `npm run format:check` no CI toda vez, mesmo sem nenhuma
// mudança real de conteúdo.
// resolveConfig recebe um arquivo: com uma pasta ele não acha o .prettierrc, e
// o código dos exemplos sairia no estilo padrão do Prettier.
const prettierConfig = await prettier.resolveConfig(fileURLToPath(import.meta.url))
const fmt = (content, filepath) => prettier.format(content, { ...prettierConfig, filepath })

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = join(root, 'docs/components')
const manifest = JSON.parse(readFileSync(join(root, 'baseline.manifest.json'), 'utf8'))

mkdirSync(outDir, { recursive: true })
// limpa saída antiga — evita página órfã de um componente removido do manifest
for (const f of readdirSync(outDir)) {
  if (f.endsWith('.md')) unlinkSync(join(outDir, f))
}

const header = (name) => `<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# ${name}
`

function renderProps(props) {
  if (!props) return ''
  const rows = Object.entries(props).map(([name, p]) => {
    const values = Array.isArray(p.values) ? p.values.map((v) => `\`${v}\``).join(', ') : '—'
    const on = p.on ? ` (em \`${p.on}\`)` : ''
    return `| \`${name}\`${on} | ${values} | \`${p.default}\` | \`${p.dataAttribute}\` |`
  })
  const guides = Object.entries(props)
    .filter(([, p]) => p.guide)
    .map(
      ([name, p]) => `#### Quando usar cada \`${name}\`

| Valor | Quando usar |
|---|---|
${p.values.map((v) => `| \`${v}\` | ${p.guide[v]} |`).join('\n')}
`,
    )
  const old = Object.entries(props).flatMap(([name, p]) =>
    Object.entries(p.deprecated ?? {}).map(
      ([from, to]) => `- \`${name}="${from}"\` virou \`${name}="${to}"\``,
    ),
  )
  return `### Props

| Nome | Valores | Default | Data-attribute |
|---|---|---|---|
${rows.join('\n')}

${guides.join('\n')}${old.length ? `\nNomes antigos, aceitos até a 1.0:\n\n${old.join('\n')}\n` : ''}`
}

const bullets = (items) => items.map((i) => `- ${i}`).join('\n')

// vira link a primeira menção solta ao componente; dentro de `código`, não dá
// pra linkar, então o link vai no fim
function linkTo({ instead, component }) {
  if (!component) return instead
  const link = `[${component}](./${component}.md)`
  const mention = new RegExp(`(?<![\`.<\\w])${component}(?![\`.\\w]\\w)`)
  return mention.test(instead) ? instead.replace(mention, link) : `${instead} Veja ${link}.`
}

function renderUsage(usage) {
  const rules = (level) => usage.rules.filter((r) => r.level === level).map((r) => r.rule)
  const sections = [
    `## Quando usar\n\n${bullets(usage.useWhen)}`,
    `## Quando não usar\n\n| Situação | Em vez disso |\n|---|---|\n${usage.avoidWhen
      .map((a) => {
        return `| ${a.when} | ${linkTo(a)} |`
      })
      .join('\n')}`,
  ]
  if (rules('must').length) sections.push(`## Obrigatório\n\n${bullets(rules('must'))}`)
  if (rules('should').length) sections.push(`## Recomendado\n\n${bullets(rules('should'))}`)
  if (usage.keyboard?.length) {
    const rows = usage.keyboard.map((k) => `| ${k.keys} | ${k.action} |`).join('\n')
    sections.push(`## Teclado\n\n| Tecla | O que faz |\n|---|---|\n${rows}`)
  }
  const examples = usage.examples.map((e) => {
    const code = readFileSync(join(root, e.file), 'utf8').trim()
    return `### ${e.title}\n\n\`\`\`tsx\n${code}\n\`\`\`\n\nArquivo: [\`${e.file}\`](../../${e.file})`
  })
  sections.push(`## Exemplos\n\n${examples.join('\n\n')}`)
  return `${sections.join('\n\n')}\n`
}

function renderParts(parts) {
  const rows = Object.entries(parts).map(([name, p]) => {
    const cls = p.cssClass ? `\`${p.cssClass}\`` : '—'
    const note = p.note ? ` — ${p.note}` : ''
    return `| \`${name}\` | ${p.styled ? 'sim' : 'não (reexportado puro do Base UI)'} | ${cls}${note} |`
  })
  return `### Partes

| Parte | Estilizada pelo baseline-ui | Classe CSS |
|---|---|---|
${rows.join('\n')}
`
}

function renderComponent(name, c) {
  const lines = [
    header(name),
    `${c.usage.summary}\n`,
    renderUsage(c.usage),
    '## Contrato técnico\n',
  ]

  lines.push(
    c.base
      ? `**Tipo:** \`${c.kind}\` — comportamento herdado de \`${c.base}\` (ver [ADR 0001](../decisions/0001-por-que-base-ui.md): Base UI cuida de teclado, foco e ARIA; o baseline-ui só adiciona tokens + CSS).\n`
      : `**Tipo:** \`${c.kind}\` — componente puro, sem motor headless (não há comportamento interativo a herdar).\n`,
  )

  if (c.kind === 'compound') lines.push(renderParts(c.parts))
  else if (c.cssClass) lines.push(`**Classe CSS:** \`${c.cssClass}\`\n`)

  if (c.props) lines.push(renderProps(c.props))

  if (c.states?.length) {
    lines.push(`### Estados\n\n${c.states.map((s) => `- \`${s}\``).join('\n')}\n`)
  }

  if (c.tokens?.length) {
    const byFile = new Map()
    for (const t of c.tokens) {
      const f = tokenFile(t)
      if (!byFile.has(f)) byFile.set(f, [])
      byFile.get(f).push(t)
    }
    const rows = [...byFile.entries()]
      .map(([file, toks]) => toks.map((t) => `| \`${t}\` | \`${file}\` |`).join('\n'))
      .join('\n')
    lines.push(`### Tokens consumidos\n\n| Token | Origem |\n|---|---|\n${rows}\n`)
  }

  return lines.join('\n')
}

const names = Object.keys(manifest.components).sort()
for (const name of names) {
  const path = join(outDir, `${name}.md`)
  writeFileSync(path, await fmt(renderComponent(name, manifest.components[name]), path))
}

const index = `<!-- ARQUIVO GERADO — não edite à mão. Fonte: baseline.manifest.json. -->

# Componentes (${names.length})

| Componente | Para que serve |
|---|---|
${names.map((n) => `| [${n}](./${n}.md) | ${manifest.components[n].usage.summary} |`).join('\n')}

## O que ainda não existe

Nomes comuns em outras bibliotecas que o baseline-ui **não** exporta.

| Nome | O que fazer |
|---|---|
${manifest.notAvailable.map((n) => `| \`${n.name}\` | ${n.instead} |`).join('\n')}
`
const indexPath = join(outDir, 'README.md')
writeFileSync(indexPath, await fmt(index, indexPath))

console.log(
  `docs/components/: ${names.length} páginas + índice geradas a partir do manifest v${manifest.version}`,
)
