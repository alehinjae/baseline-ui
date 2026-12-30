#!/usr/bin/env node
// baseline-check [pastas] — reprova a tela que inventa peça ou visual (ADR 0032).
// Vai pronto no pacote, em dist/check.js, ao lado de dist/styles.css.
import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { compare, countProblems, growth, inspectList, shrink } from './exceptions.mjs'
import { inspectUsage, tokensIn } from './usage-rules.mjs'

const HELP = `Uso: baseline-check [pastas] [opções]

  pastas              código da tela, uma ou mais (padrão: src)
  --list <arquivo>    exceções do produto (padrão: baseline.exceptions.json)
  --start             cria a lista com o que já existe; só na primeira vez
  --shrink            tira da lista o que já foi resolvido; nunca acrescenta
  --since <ref>       reprova se a lista cresceu desde esse commit (use no CI)`

const fail = (lines) => {
  console.error([lines].flat().join('\n'))
  process.exit(1)
}

let args
try {
  args = parseArgs({
    allowPositionals: true,
    options: {
      list: { type: 'string', default: 'baseline.exceptions.json' },
      start: { type: 'boolean' },
      shrink: { type: 'boolean' },
      since: { type: 'string' },
      help: { type: 'boolean' },
    },
  })
} catch (error) {
  fail([error.message, HELP])
}
if (args.values.help) {
  console.log(HELP)
  process.exit(0)
}
const { list: listFile, since } = args.values
const folders = args.positionals.length ? args.positionals : ['src']
for (const folder of folders) if (!existsSync(folder)) fail(`${folder} não existe. ${HELP}`)

const git = (...params) =>
  execFileSync('git', params, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
/** A lista como estava num commit, ou null se ela ainda não existia. */
const listAt = (ref) => {
  try {
    const path = join(git('rev-parse', '--show-prefix').trim(), relative('.', resolve(listFile)))
    return JSON.parse(git('show', `${ref}:${path.replaceAll('\\', '/')}`))
  } catch {
    return null
  }
}
const save = (list) => writeFileSync(listFile, `${JSON.stringify(list, null, 2)}\n`)

// o Set evita contar duas vezes uma pasta que está dentro de outra
const names = [
  ...new Set(
    folders.flatMap((folder) =>
      readdirSync(folder, { recursive: true, encoding: 'utf8' }).map((f) =>
        join(folder, f).replaceAll('\\', '/'),
      ),
    ),
  ),
].filter((f) => !f.includes('node_modules/') && !/\.(test|spec|stories)\.[jt]sx?$/.test(f))
// o que não dá para ler não pode passar como conferido
const unread = names.filter((f) => /\.(scss|sass|less|styl|vue|svelte|astro)$/.test(f))
if (unread.length)
  fail(['baseline-check só lê JS, TS e CSS. Não sabe conferir:', ...unread.map((f) => `  ${f}`)])
const files = names
  .filter((f) => /\.([cm]?[jt]sx?|css)$/.test(f) && !f.endsWith('.d.ts'))
  .map((file) => ({ file, source: readFileSync(file, 'utf8') }))
if (!files.length) fail(`${folders.join(', ')} não tem arquivo de tela para conferir`)

let problems
try {
  const tokens = tokensIn(readFileSync(new URL('../dist/styles.css', import.meta.url), 'utf8'))
  // cores com nome da marca só existem no CSS que o baseline-theme gerou
  for (const f of files)
    if (/@layer baseline\.theme\s*\{/.test(f.source))
      for (const t of tokensIn(f.source)) tokens.add(t)
  problems = inspectUsage(files, { tokens })
} catch (error) {
  fail(`não deu para ler ${error.message}`)
}

if (args.values.start) {
  if (existsSync(listFile) || listAt('HEAD'))
    fail(`${listFile} já existe: a lista só nasce uma vez. Para reduzir, use --shrink.`)
  save({
    about:
      'Exceções do baseline-check. debt: o que já existia, só diminui (--shrink). approved: aceito pelo dono do produto, com file, rule, what e reason.',
    debt: countProblems(problems),
    approved: [],
  })
  console.log(`${listFile} criado com ${problems.length} pendências em ${files.length} arquivos.`)
  process.exit(0)
}

let list = { debt: {}, approved: [] }
if (existsSync(listFile)) {
  try {
    list = JSON.parse(readFileSync(listFile, 'utf8'))
  } catch (error) {
    fail(`${listFile} não é um JSON válido: ${error.message}`)
  }
}
const invalid = inspectList(list)
if (invalid.length) fail([`${listFile} tem problema:`, ...invalid.map((e) => `  ${e}`)])
if (args.values.shrink) {
  list = shrink(problems, list)
  save(list)
}

const { fresh, stale } = compare(problems, list)
const out = []
if (fresh.length) {
  out.push(`${fresh.length} ponto(s) fora do baseline-ui:`)
  const groups = new Map()
  for (const p of fresh) {
    const title = `${p.rule}: ${p.why}`
    groups.set(title, [...(groups.get(title) ?? []), p])
  }
  for (const [title, found] of groups) {
    out.push(`\n${title}`)
    for (const p of found)
      out.push(
        `  ${p.file}:${p.line}  ${p.what}${p.listed ? ` (a lista aceita ${p.listed}, aqui há mais)` : ''}`,
      )
  }
  out.push(
    '',
    'Use o componente que existe (docs/components do pacote). Se ele não existe, pare e',
    'pergunte ao dono do produto: a peça nova nasce no baseline-ui, e não na tela.',
  )
}
if (stale.length) {
  out.push(`${stale.length} exceção(ões) já resolvida(s). Tire da lista com --shrink:`)
  for (const s of stale) out.push(`  ${s.key} (na lista: ${s.allowed}, no código: ${s.now})`)
}
if (since) {
  try {
    git('cat-file', '-e', `${since}^{commit}`)
  } catch {
    fail(`--since: o commit ${since} não existe aqui (no CI, baixe o histórico: fetch-depth: 0)`)
  }
  const before = listAt(since)
  const grew = before ? growth(before, list) : []
  if (grew.length) {
    out.push(`A lista de exceções cresceu desde ${since}. Só o dono do produto decide isso:`)
    for (const key of grew) out.push(`  ${key}`)
  }
}
if (out.length) fail(out)

const debt = Object.values(list.debt ?? {}).reduce((a, n) => a + n, 0)
const approved = (list.approved ?? []).length
console.log(
  `baseline-check: ${files.length} arquivos, nada novo fora do baseline-ui` +
    (debt || approved ? ` (${debt} pendências antigas, ${approved} exceções aprovadas)` : ''),
)
