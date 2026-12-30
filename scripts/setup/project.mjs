// O que o baseline-init precisa saber do produto antes de propor mudanças (spec 0022).
import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'

const LOCKS = {
  'package-lock.json': 'npm',
  'pnpm-lock.yaml': 'pnpm',
  'yarn.lock': 'yarn',
  'bun.lock': 'bun',
  'bun.lockb': 'bun',
}
const RELEASE =
  /^https:\/\/github\.com\/alehinjae\/baseline-ui\/releases\/download\/v(\d+\.\d+\.\d+)\/baseline-ui-\1\.tgz$/

export const releaseUrl = (version) =>
  `https://github.com/alehinjae/baseline-ui/releases/download/v${version}/baseline-ui-${version}.tgz`

/** De onde o produto instala o baseline-ui: release, local (cópia) ou other. */
export function sourceOf(spec) {
  const release = spec.match(RELEASE)
  if (release) return { kind: 'release', version: release[1] }
  return { kind: /^(file|link|workspace):/.test(spec) ? 'local' : 'other', version: null }
}

/** As pastas da tela, tiradas de um script que já chama o baseline-check. */
export function foldersIn(scripts = {}) {
  for (const script of Object.values(scripts)) {
    const call = script.match(/\bbaseline-check\b([^&|;]*)/)
    if (!call) continue
    const words = call[1].trim().split(/\s+/).filter(Boolean)
    const folders = words.filter(
      (w, i) => !w.startsWith('-') && !['--since', '--list'].includes(words[i - 1]),
    )
    return folders.length ? folders : ['src']
  }
  return null
}

const posix = (path) => path.replaceAll('\\', '/')

export function readProject(cwd) {
  const app = resolve(cwd)
  const file = join(app, 'package.json')
  if (!existsSync(file)) throw new Error('rode na pasta do package.json que instala o baseline-ui')
  let pkg
  try {
    pkg = JSON.parse(readFileSync(file, 'utf8'))
  } catch (error) {
    throw new Error(`package.json não é um JSON válido: ${error.message}`)
  }
  const spec = pkg.dependencies?.['baseline-ui'] ?? pkg.devDependencies?.['baseline-ui']
  if (!spec) throw new Error('este package.json não instala o baseline-ui')

  const git = (...args) =>
    execFileSync('git', args, { cwd: app, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
  let prefix
  try {
    prefix = git('rev-parse', '--show-prefix').trim()
  } catch {
    throw new Error('o projeto precisa estar num repositório git: é o que permite desfazer')
  }
  // a raiz sai do prefixo, e não de --show-toplevel: no Windows, os dois
  // podem escrever a mesma pasta de jeitos diferentes
  const appPath = prefix.replace(/\/$/, '')
  const root = appPath ? resolve(app, ...appPath.split('/').map(() => '..')) : app

  let manager = null
  for (let dir = app; !manager; dir = dirname(dir)) {
    const lock = Object.keys(LOCKS).find((name) => existsSync(join(dir, name)))
    if (lock) manager = { name: LOCKS[lock], dir: posix(relative(root, dir)) }
    if (dir === root) break
  }

  // sem este campo, o GitHub usa o pnpm mais novo, que pode recusar o lockfile de outro
  let pinned = false
  for (let dir = app; !pinned; dir = dirname(dir)) {
    const near = join(dir, 'package.json')
    if (existsSync(near))
      pinned = /"packageManager"\s*:\s*"pnpm@\d/.test(readFileSync(near, 'utf8'))
    if (dir === root) break
  }

  let remote = ''
  try {
    remote = git('remote', 'get-url', 'origin')
  } catch {
    // sem remoto, não há onde rodar workflow
  }

  const workflows = {}
  const folder = join(root, '.github/workflows')
  if (existsSync(folder))
    for (const name of readdirSync(folder).filter((f) => /\.ya?ml$/.test(f)))
      workflows[name] = readFileSync(join(folder, name), 'utf8')

  const nodeFile = ['.nvmrc', '.node-version']
    .flatMap((name) => [posix(join(appPath, name)), name])
    .find((name) => existsSync(join(root, name)))

  return {
    app,
    appPath,
    root,
    git,
    pkg,
    source: sourceOf(spec),
    manager: { name: null, dir: appPath, ...manager, pinned },
    github: /github\.com[:/]/.test(remote),
    workflows,
    nodeFile,
  }
}
