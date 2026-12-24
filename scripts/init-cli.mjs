#!/usr/bin/env node
// baseline-init [pastas] — liga o baseline-ui num produto: MCP, regras para agentes,
// conferência da tela e aviso de versão nova (spec 0022, ADR 0035).
// Vai pronto no pacote, em dist/init.js, ao lado de dist/check.js.
import { spawnSync } from 'node:child_process'
import {
  appendFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  realpathSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { dirname, join, posix } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import {
  agentRules,
  alreadyChecked,
  checkCommand,
  importsAgents,
  mcpJson,
  packageJson,
  withBlock,
  workflow,
} from './setup/changes.mjs'
import { foldersIn, readProject, releaseUrl } from './setup/project.mjs'
import { changesBetween, isNewer, latestVersion, prBody } from './setup/update.mjs'
import { checkWorkflow, updateWorkflow } from './setup/workflows.mjs'

const HELP = `Uso: baseline-init [pastas] [opções], na pasta do package.json do app

  pastas              código da tela, uma ou mais (padrão: as do script, ou src)
  (sem opção)         mostra o que mudaria, sem gravar nada
  --write             grava as mudanças
  --status            diz a versão instalada e o que está ligado
  --update <pasta>    usado pelo workflow: troca a versão e deixa o texto do PR na pasta`

const fail = (lines) => {
  console.error([lines].flat().join('\n'))
  process.exit(1)
}

let args
try {
  args = parseArgs({
    allowPositionals: true,
    options: {
      write: { type: 'boolean' },
      status: { type: 'boolean' },
      update: { type: 'string' },
      help: { type: 'boolean' },
    },
  })
} catch (error) {
  fail([error.message, HELP])
}
const { write, status, update } = args.values
if (args.values.help) {
  console.log(HELP)
  process.exit(0)
}
if ([write, status, update !== undefined].filter(Boolean).length > 1)
  fail(['use só uma opção por vez.', HELP])

let project
try {
  project = readProject('.')
} catch (error) {
  fail(`baseline-init: ${error.message}`)
}
const { root, app, appPath, git, manager, source } = project
const folders = (
  args.positionals.length ? args.positionals : (foldersIn(project.pkg.scripts) ?? ['src'])
).map((f) => posix.normalize(f.replaceAll('\\', '/')).replace(/(.)\/$/, '$1'))
for (const folder of folders) {
  // os nomes vão para dentro de scripts e workflows
  if (!/^[\w@.][\w@./-]*$/.test(folder) || folder.startsWith('..'))
    fail(`${folder}: use pastas de dentro do app, sem espaço nem símbolo no nome`)
  if (!existsSync(join(app, folder)))
    fail(
      `${folder} não existe. Diga as pastas da tela, por exemplo: npx baseline-init app components`,
    )
}

// no pacote, check.js fica ao lado; aqui, é o código antes de ser montado
const checker = ['./check.js', './check-cli.mjs']
  .map((name) => fileURLToPath(new URL(name, import.meta.url)))
  .find(existsSync)
const run = (command, params, options = {}) => {
  const result = spawnSync(command, params, { cwd: app, encoding: 'utf8', ...options })
  if (result.error) throw result.error
  return { ok: result.status === 0, output: `${result.stdout}${result.stderr}` }
}
/** npm e pnpm são scripts .cmd no Windows, e só abrem pelo shell. */
const runManager = (params) =>
  process.platform === 'win32'
    ? run([manager.name, ...params].join(' '), [], { shell: true })
    : run(manager.name, params)

const read = (path) =>
  existsSync(join(root, path)) ? readFileSync(join(root, path), 'utf8') : null
const inApp = (path) => (appPath ? `${appPath}/${path}` : path)

/** Cada parte: o que é, o arquivo, o texto de antes e o de depois, ou por que ficou de fora. */
function plan() {
  const parts = []
  const add = (what, path, change) => {
    const before = read(path)
    try {
      const after = change(before)
      parts.push(
        typeof after === 'object'
          ? { what, path, before, ...after }
          : { what, path, before, after },
      )
    } catch (error) {
      throw new Error(`${path} ${error.message}`)
    }
  }

  const pkgPath = `${appPath ? `${appPath}/` : ''}`
  add('Consulta (MCP)', '.mcp.json', (text) => {
    const after = mcpJson(text, pkgPath)
    const used = JSON.parse(after).mcpServers['baseline-ui'].args?.find((a) =>
      /(^|\/)node_modules\/baseline-ui\/dist\/mcp\.js$/.test(a),
    )
    const other = used?.replace(/node_modules\/baseline-ui\/dist\/mcp\.js$/, '')
    if (other !== undefined && other !== pkgPath && existsSync(join(root, other, 'package.json')))
      throw new Error(
        `já liga o baseline-ui de ${other || 'outra pasta'}. Só dá para ligar um app por repositório`,
      )
    return after
  })
  // quem abre o agente na pasta do app começa por ela, e o caminho da raiz não serviria
  if (appPath) add('Consulta na pasta do app', inApp('.mcp.json'), (text) => mcpJson(text, ''))

  const block = agentRules({
    appPath,
    check: checkCommand(project.pkg.scripts, folders, manager.name ?? 'npm'),
  })
  add('Regras para agentes', 'AGENTS.md', (text) => withBlock(text, block))
  const claude = read('CLAUDE.md')
  const sameFile =
    claude !== null &&
    existsSync(join(root, 'AGENTS.md')) &&
    realpathSync(join(root, 'CLAUDE.md')) === realpathSync(join(root, 'AGENTS.md'))
  if (claude !== null && !sameFile && !importsAgents(claude))
    add('Regras para o Claude', 'CLAUDE.md', (text) => withBlock(text, block))

  add('Comando de conferência', inApp('package.json'), (text) => packageJson(text, folders))

  const list = inApp('baseline.exceptions.json')
  if (read(list) === null) {
    const { ok, output } = run(process.execPath, [checker, ...folders])
    const found = output.match(/^(\d+) ponto\(s\) fora do baseline-ui/m)?.[1]
    if (!ok && !found) throw new Error(`a tela não pôde ser conferida:\n${output.trim()}`)
    if (found)
      parts.push({
        what: 'Lista de pendências',
        path: list,
        before: null,
        start: true,
        note: `${found} pendência(s) de hoje`,
      })
  }

  const skip = (what, note) => parts.push({ what, note, skipped: true })
  const where = '.github/workflows'
  const settings = { ...project, manager: manager.name, folders }
  const why = !project.github
    ? 'o projeto não está no GitHub'
    : !['npm', 'pnpm'].includes(manager.name)
      ? `só com npm ou pnpm (aqui: ${manager.name ?? 'nenhum lockfile'})`
      : source.kind === 'other'
        ? 'instale o pacote pronto da versão, como no README do baseline-ui'
        : manager.name === 'pnpm' && !manager.pinned
          ? 'diga no package.json a versão do pnpm, como "packageManager": "pnpm@10.33.2"'
          : null
  const addWorkflow = (what, name, body) =>
    add(what, `${where}/${name}`, (text) => {
      const result = workflow(text, body)
      return { after: result.text, edited: result.edited }
    })
  const existing = alreadyChecked(project.workflows, project.pkg.scripts)
  if (existing)
    parts.push({ what: 'Conferência no GitHub', path: `${where}/${existing}`, kept: true })
  else if (why) skip('Conferência no GitHub', why)
  else addWorkflow('Conferência no GitHub', 'baseline-ui.yml', checkWorkflow(settings))
  if (why) skip('Aviso de versão nova', why)
  else if (source.kind === 'local')
    skip('Aviso de versão nova', 'o pacote é uma cópia dentro do projeto')
  else addWorkflow('Aviso de versão nova', 'baseline-ui-update.yml', updateWorkflow(settings))
  return parts
}

const changed = (part) => part.start || (!part.skipped && !part.kept && part.before !== part.after)

function show(parts) {
  const lines = []
  for (const part of parts) {
    if (part.skipped) lines.push(`  fica de fora  ${part.what}: ${part.note}`)
    else if (part.edited) lines.push(`  não mexo      ${part.path}: foi editado no projeto`)
    else if (part.start) lines.push(`  cria          ${part.path}: ${part.note}`)
    else if (changed(part)) {
      lines.push(`  ${part.before === null ? 'cria ' : 'muda '}         ${part.path}`)
      const old = new Set((part.before ?? '').split(/\r?\n/))
      // num arquivo que já existe, mostra o que entra
      if (part.before !== null)
        for (const line of part.after.split(/\r?\n/))
          if (line.trim() && !old.has(line)) lines.push(`                  + ${line}`)
    } else lines.push(`  já ligado     ${part.path}`)
  }
  return lines
}

function save(parts) {
  const todo = parts.filter(changed)
  const paths = todo.filter((p) => p.before !== null).map((p) => p.path)
  const dirty = paths.length ? git('-C', root, 'status', '--porcelain', '--', ...paths).trim() : ''
  if (dirty) fail(['guarde no git antes, para poder desfazer:', dirty])
  const done = []
  try {
    for (const part of todo) {
      const file = join(root, part.path)
      done.push(part)
      if (part.start) {
        const { ok, output } = run(process.execPath, [checker, ...folders, '--start'])
        if (!ok) throw new Error(output.trim())
        continue
      }
      mkdirSync(dirname(file), { recursive: true })
      // grava no mesmo arquivo, sem trocar por outro: um hardlink continua ligado
      writeFileSync(file, part.after)
    }
  } catch (error) {
    for (const { path, before } of done)
      if (before === null) rmSync(join(root, path), { force: true })
      else writeFileSync(join(root, path), before)
    fail(`nada foi gravado: ${error.message}`)
  }
}

async function updateTo(folder) {
  if (source.kind !== 'release')
    fail('a troca automática só vale para o pacote pronto da versão (README do baseline-ui)')
  if (!['npm', 'pnpm'].includes(manager.name)) fail('a troca automática só vale com npm ou pnpm')
  const from = source.version
  const to = await latestVersion()
  if (!isNewer(to, from)) {
    console.log(`baseline-ui ${from}: já é a última versão.`)
    return
  }
  const url = releaseUrl(to)
  const installed = runManager([
    manager.name === 'npm' ? 'install' : 'add',
    '--ignore-scripts',
    url,
  ])
  if (!installed.ok) fail([`não deu para instalar a ${to}:`, installed.output])
  const pkg = join(app, 'node_modules/baseline-ui')
  const now = JSON.parse(readFileSync(join(pkg, 'package.json'), 'utf8')).version
  if (now !== to) fail(`instalei a ${to}, mas a pasta tem a ${now}`)

  const brandScript = Object.entries(project.pkg.scripts ?? {}).find(([, s]) =>
    /^\s*baseline-theme\b[^&|;]*$/.test(s),
  )?.[0]
  const brand = brandScript ? runManager(['run', brandScript]) : null
  const check = run(process.execPath, [join(pkg, 'dist/check.js'), ...folders])
  const changes = changesBetween(readFileSync(join(pkg, 'CHANGELOG.md'), 'utf8'), from, to)

  mkdirSync(folder, { recursive: true })
  const patch = git('-C', root, 'diff', '--binary')
  if (!patch.trim()) fail('a versão mudou, mas o git não viu diferença')
  writeFileSync(join(folder, 'update.patch'), patch)
  writeFileSync(join(folder, 'body.md'), prBody({ from, to, changes, brand, check }))
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `versao=${to}\n`)
  console.log(`baseline-ui ${from} → ${to}. Conferência: ${check.ok ? 'passou' : 'reprovou'}.`)
}

try {
  if (update !== undefined) {
    await updateTo(update)
  } else if (status) {
    const last = await latestVersion().catch(() => null)
    const file = join(app, 'node_modules/baseline-ui/package.json')
    const now = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')).version : null
    const version = now ?? source.version
    const age =
      !last || !version
        ? 'não deu para ver a última'
        : isNewer(last, version)
          ? `saiu a ${last}`
          : 'é a última'
    console.log(`baseline-ui ${version ?? '?'} (${age})`)
    for (const part of plan()) {
      const state = part.skipped
        ? 'de fora '
        : part.edited
          ? 'editado '
          : part.start || part.before === null
            ? 'falta   '
            : changed(part)
              ? /<!-- baseline-ui -->|^# baseline-init /.test(part.before)
                ? 'antigo  '
                : 'falta   '
              : 'ligado  '
      console.log(`  ${state}  ${part.what}${part.note ? `: ${part.note}` : ` (${part.path})`}`)
    }
  } else {
    const parts = plan()
    const todo = parts.filter(changed)
    if (write && todo.length) save(parts)
    console.log(show(parts).join('\n'))
    if (!todo.length) console.log('\nNada a mudar.')
    else if (!write) console.log('\nNada foi gravado. Para gravar, repita com --write.')
    else {
      console.log('\nPronto. Confira com git diff e guarde no git.')
      if (todo.some((p) => p.path?.endsWith('baseline-ui-update.yml')))
        console.log(
          'Falta um passo no GitHub: Settings → Actions → General → Allow GitHub Actions to\ncreate and approve pull requests. Sem ele, o aviso de versão nova chega como issue.',
        )
    }
  }
} catch (error) {
  fail(`baseline-init: ${error.message}`)
}
