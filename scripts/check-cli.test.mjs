import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { after, beforeEach, test } from 'node:test'
import { fileURLToPath } from 'node:url'

const cli = fileURLToPath(new URL('./check-cli.mjs', import.meta.url))
const made = []
let dir
const write = (file, text) => writeFileSync(join(dir, file), text)
const list = () => JSON.parse(readFileSync(join(dir, 'baseline.exceptions.json'), 'utf8'))
const git = (...args) =>
  execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', ...args], {
    cwd: dir,
    stdio: 'pipe',
  })
const run = (...args) => {
  const { status, stdout, stderr } = spawnSync(process.execPath, [cli, ...args], {
    cwd: dir,
    encoding: 'utf8',
  })
  return { status, out: stdout + stderr }
}
const screen = (body) => write('src/a.tsx', `export const A = () => <main>${body}</main>\n`)

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'baseline-check-'))
  made.push(dir)
  mkdirSync(join(dir, 'src'))
})
after(() =>
  made.forEach((d) => rmSync(d, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })),
)

test('tela limpa passa; botão feito à mão reprova e diz o que usar', () => {
  screen('<h1>Oi</h1>')
  assert.equal(run().status, 0)
  screen('<button>Oi</button>')
  const { status, out } = run()
  assert.equal(status, 1)
  assert.match(out, /src\/a\.tsx:1 {2}<button>/)
  assert.match(out, /use Button/)
})

test('a lista nasce uma vez, segura o que já existia e só diminui', () => {
  screen('<button /><table />')
  assert.equal(run('--start').status, 0)
  assert.equal(run().status, 0)
  assert.equal(run('--start').status, 1)
  screen('<button /><button /><table />')
  assert.match(run().out, /a lista aceita 1, aqui há mais/)
  assert.equal(run('--shrink').status, 1, 'uma peça a mais reprova mesmo com --shrink')
  screen('<table />')
  assert.equal(run().status, 1, 'o que foi resolvido tem de sair da lista')
  assert.equal(run('--shrink').status, 0)
  assert.deepEqual(list().debt, { 'src/a.tsx | raw-element | <table>': 1 })
})

test('--since acusa a lista que cresceu, e apagar a lista não a deixa renascer', () => {
  screen('<table />')
  run('--start')
  git('init', '-q')
  git('add', '.')
  git('commit', '-qm', 'a')
  assert.equal(run('--since', 'HEAD').status, 0)
  screen('<table /><button />')
  write(
    'baseline.exceptions.json',
    JSON.stringify({
      ...list(),
      approved: [
        {
          file: 'src/a.tsx',
          rule: 'raw-element',
          what: '<button>',
          reason: 'motivo escrito por alguém',
        },
      ],
    }),
  )
  assert.equal(run().status, 0)
  assert.match(run('--since', 'HEAD').out, /cresceu desde HEAD/)
  assert.equal(run('--since', 'naoexiste').status, 1)
  rmSync(join(dir, 'baseline.exceptions.json'))
  assert.equal(run('--start').status, 1)
})

test('o que não dá para conferir reprova', () => {
  screen('<h1>Oi</h1>')
  write('src/b.scss', '.x { color: red }')
  assert.match(run().out, /b\.scss/)
  assert.equal(run('pasta-que-nao-existe').status, 1)
  assert.equal(run('--desligar').status, 1)
})

test('confere várias pastas com uma lista só, sem contar arquivo repetido', () => {
  screen('<button />')
  mkdirSync(join(dir, 'src/partes'))
  mkdirSync(join(dir, 'telas'))
  write('src/partes/b.tsx', 'export const B = () => <table />')
  write('telas/c.tsx', 'export const C = () => <button />')
  assert.equal(run('src', 'src/partes', './telas', '--start').status, 0)
  assert.deepEqual(list().debt, {
    'src/a.tsx | raw-element | <button>': 1,
    'src/partes/b.tsx | raw-element | <table>': 1,
    'telas/c.tsx | raw-element | <button>': 1,
  })
  assert.equal(run('src', 'telas').status, 0)
  assert.equal(run('src', 'nao-existe').status, 1)
})
