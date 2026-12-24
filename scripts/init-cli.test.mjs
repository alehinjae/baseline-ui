import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import {
  existsSync,
  linkSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { after, test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { releaseUrl } from './setup/project.mjs'

const cli = fileURLToPath(new URL('./init-cli.mjs', import.meta.url))
const made = []
after(() =>
  made.forEach((d) => rmSync(d, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })),
)

/** Um produto fictício, já guardado no git. */
function product({
  app = '',
  files = {},
  dep = releaseUrl('0.18.0'),
  pkg = {},
  github = true,
  lock = 'package-lock.json',
} = {}) {
  const root = mkdtempSync(join(tmpdir(), 'baseline-init-'))
  made.push(root)
  const write = (path, text) => {
    mkdirSync(dirname(join(root, path)), { recursive: true })
    writeFileSync(join(root, path), text)
  }
  const git = (...args) =>
    execFileSync(
      'git',
      ['-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'core.autocrlf=false', ...args],
      { cwd: root, encoding: 'utf8', stdio: 'pipe' },
    )
  const at = (path) => (app ? `${app}/${path}` : path)
  write(
    at('package.json'),
    `${JSON.stringify({ name: 'p', ...pkg, dependencies: { 'baseline-ui': dep } }, null, 2)}\n`,
  )
  write(at('src/a.tsx'), 'export const A = () => <h1>Oi</h1>\n')
  if (lock) write(lock, '')
  for (const [path, text] of Object.entries(files)) write(path, text)
  git('init', '-q')
  if (github) git('remote', 'add', 'origin', 'https://github.com/x/y.git')
  const commit = () => {
    git('add', '-A')
    git('commit', '-qm', 'a')
  }
  commit()
  const run = (...args) => {
    const { status, stdout, stderr } = spawnSync(process.execPath, [cli, ...args], {
      cwd: join(root, app),
      encoding: 'utf8',
    })
    return { status, out: stdout + stderr }
  }
  const read = (path) => readFileSync(join(root, path), 'utf8')
  /** todos os arquivos com o conteúdo, para provar que nada mudou */
  const all = () =>
    Object.fromEntries(
      readdirSync(root, { recursive: true, encoding: 'utf8' })
        .filter((f) => !/^\.git([\\/]|$)/.test(f) && statSync(join(root, f)).isFile())
        .map((f) => [f, read(f)]),
    )
  return { root, write, git, commit, run, read, all, has: (p) => existsSync(join(root, p)) }
}

for (const [name, options, app, exec] of [
  ['na raiz, com npm', {}, '', 'npx --no-install'],
  [
    'em subpasta, com pnpm',
    {
      app: 'apps/web',
      lock: 'pnpm-lock.yaml',
      files: { 'package.json': '{"packageManager":"pnpm@10.33.2"}' },
    },
    'apps/web/',
    'pnpm exec',
  ],
])
  test(`app ${name}: mostra, grava e não muda na segunda vez`, () => {
    const p = product(options)
    const before = p.all()
    const preview = p.run()
    assert.equal(preview.status, 0, preview.out)
    assert.match(preview.out, /Nada foi gravado/)
    assert.deepEqual(p.all(), before, 'sem --write nada muda')

    assert.equal(p.run('--write').status, 0)
    assert.deepEqual(JSON.parse(p.read('.mcp.json')).mcpServers['baseline-ui'].args, [
      `${app}node_modules/baseline-ui/dist/mcp.js`,
    ])
    if (app)
      assert.deepEqual(JSON.parse(p.read(`${app}.mcp.json`)).mcpServers['baseline-ui'].args, [
        'node_modules/baseline-ui/dist/mcp.js',
      ])
    assert.equal(JSON.parse(p.read(`${app}package.json`)).scripts['check:ui'], 'baseline-check src')
    assert.match(p.read('AGENTS.md'), /list_components/)
    assert.ok(
      p.read('.github/workflows/baseline-ui.yml').includes(`${exec} baseline-check src --since`),
    )
    assert.ok(
      p
        .read('.github/workflows/baseline-ui-update.yml')
        .includes(`${exec} baseline-init src --update`),
    )
    assert.ok(!p.has(`${app}baseline.exceptions.json`), 'sem pendência, sem lista')

    const written = p.all()
    const again = p.run('--write')
    assert.match(again.out, /Nada a mudar/)
    assert.deepEqual(p.all(), written)
  })

test('completa os arquivos do produto sem perder nada', () => {
  const p = product({
    pkg: { scripts: { dev: 'vite' } },
    files: {
      '.mcp.json': '{\n  "mcpServers": {\n    "meu": { "command": "x" }\n  }\n}\n',
      'AGENTS.md': '# Minhas regras\n',
      'CLAUDE.md': 'Regra só do Claude.\n',
    },
  })
  assert.equal(p.run('--write').status, 0)
  assert.ok(p.read('.mcp.json').includes('"meu": { "command": "x" }'))
  assert.ok(p.read('AGENTS.md').startsWith('# Minhas regras\n'))
  assert.match(p.read('CLAUDE.md'), /^Regra só do Claude\.\n\n<!-- baseline-ui -->/)
  assert.equal(JSON.parse(p.read('package.json')).scripts.dev, 'vite')
})

test('CLAUDE.md que importa, ou que é o mesmo arquivo', () => {
  const p = product({ files: { 'CLAUDE.md': '@AGENTS.md\n' } })
  p.run('--write')
  assert.equal(p.read('CLAUDE.md'), '@AGENTS.md\n')

  const q = product({ files: { 'AGENTS.md': '# Regras\n' } })
  linkSync(join(q.root, 'AGENTS.md'), join(q.root, 'CLAUDE.md'))
  q.commit()
  q.run('--write')
  assert.equal(
    statSync(join(q.root, 'CLAUDE.md')).ino,
    statSync(join(q.root, 'AGENTS.md')).ino,
    'o hardlink continua',
  )
  assert.equal(q.read('AGENTS.md').split('<!-- baseline-ui -->').length, 2, 'um bloco só')
})

test('um arquivo que não dá para ler para tudo, sem gravar nos outros', () => {
  const p = product({ files: { '.mcp.json': '{ // comentário\n}' } })
  const before = p.all()
  const { status, out } = p.run('--write')
  assert.equal(status, 1)
  assert.match(out, /\.mcp\.json não é um JSON válido/)
  assert.deepEqual(p.all(), before)
})

test('não grava por cima de mudança que ainda não está no git', () => {
  const p = product({ files: { 'AGENTS.md': '# a\n' } })
  p.write('AGENTS.md', '# b\n')
  const { status, out } = p.run('--write')
  assert.equal(status, 1)
  assert.match(out, /guarde no git antes/)
  assert.equal(p.read('AGENTS.md'), '# b\n')
  assert.ok(!p.has('.mcp.json'))
})

test('pendências: cria a lista uma vez e nunca a aumenta', () => {
  const p = product({
    files: {
      'app/a.tsx': 'export const A = () => <button />\n',
      'partes/b.tsx': 'export const B = () => <table />\n',
    },
  })
  assert.match(p.run('app', 'partes').out, /cria +baseline\.exceptions\.json: 2 pendência/)
  assert.equal(p.run('app', 'partes', '--write').status, 0)
  const list = p.read('baseline.exceptions.json')
  assert.equal(Object.keys(JSON.parse(list).debt).length, 2)
  p.write('app/c.tsx', 'export const C = () => <button />\n')
  assert.match(p.run('--write').out, /Nada a mudar/, 'as pastas vêm do script')
  assert.equal(p.read('baseline.exceptions.json'), list)
})

test('respeita a conferência que o produto já tem e o workflow que ele editou', () => {
  const p = product({
    pkg: { scripts: { conferir: 'baseline-check src' } },
    files: {
      '.github/workflows/tela.yml': 'jobs:\n  a:\n    steps:\n      - run: npm run conferir\n',
    },
  })
  p.run('--write')
  assert.ok(!p.has('.github/workflows/baseline-ui.yml'))
  assert.equal(JSON.parse(p.read('package.json')).scripts['check:ui'], undefined)
  assert.match(
    p.read('AGENTS.md'),
    /rode `npm run conferir`/,
    'as regras citam o script do produto',
  )
  const file = '.github/workflows/baseline-ui-update.yml'
  p.write(file, p.read(file).replace("'23 9 * * 1'", "'0 8 * * 5'"))
  p.commit()
  const { out } = p.run('--write')
  assert.match(out, /não mexo +\.github\/workflows\/baseline-ui-update\.yml/)
  assert.ok(p.read(file).includes("'0 8 * * 5'"))
})

test('fora do GitHub, com Yarn ou com cópia: liga o que dá e diz o motivo', () => {
  for (const [options, reason] of [
    [{ github: false }, /não está no GitHub/],
    [{ lock: 'pnpm-lock.yaml' }, /diga no package\.json a versão do pnpm/],
    [{ lock: 'yarn.lock' }, /só com npm ou pnpm \(aqui: yarn\)/],
    [{ dep: 'github:alehinjae/baseline-ui#v0.18.0' }, /instale o pacote pronto/],
    [{ dep: 'file:../copia' }, /cópia dentro do projeto/],
  ]) {
    const p = product(options)
    const { status, out } = p.run('--write')
    assert.equal(status, 0, out)
    assert.match(out, reason)
    assert.ok(p.has('.mcp.json') && !p.has('.github/workflows/baseline-ui-update.yml'))
  }
})

test('um segundo app no mesmo repositório não toma o lugar do primeiro', () => {
  const p = product({ app: 'um' })
  p.run('--write')
  p.write('dois/package.json', p.read('um/package.json'))
  p.write('dois/src/a.tsx', 'export const A = () => <h1 />\n')
  p.commit()
  const { status, stdout, stderr } = spawnSync(process.execPath, [cli, '--write'], {
    cwd: join(p.root, 'dois'),
    encoding: 'utf8',
  })
  assert.equal(status, 1)
  assert.match(stdout + stderr, /um app por repositório/)
})

test('recusa pasta que não existe, de fora ou com símbolo', () => {
  const p = product()
  for (const folder of ['nada', '../fora', 'src;echo', '$(x)'])
    assert.equal(p.run(folder).status, 1, folder)
  assert.equal(p.run('--write', '--status').status, 1)
})

test('--status diz o que falta, o que está ligado e o que ficou antigo', () => {
  const p = product({ files: { 'AGENTS.md': '# a\n' } })
  assert.match(
    p.run('--status').out,
    /falta +Regras para agentes[\s\S]*falta +Comando de conferência/,
  )
  p.run('--write')
  assert.match(p.run('--status').out, /ligado +Consulta[\s\S]*ligado +Aviso de versão nova/)
  p.write('AGENTS.md', p.read('AGENTS.md').replace('Pare e pergunte', 'Pergunte'))
  assert.match(p.run('--status').out, /antigo +Regras para agentes/)
})
