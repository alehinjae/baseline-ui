import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  addToJson,
  agentRules,
  alreadyChecked,
  checkCommand,
  importsAgents,
  mcpJson,
  packageJson,
  sign,
  withBlock,
  workflow,
} from './setup/changes.mjs'
import { foldersIn, releaseUrl, sourceOf } from './setup/project.mjs'
import { changesBetween, isNewer, prBody } from './setup/update.mjs'

test('JSON: acrescenta no fim e não toca no resto do arquivo', () => {
  const text =
    '{\n  "mcpServers": {\n    "outro": { "command": "x", "args": ["a", "b"] }\n  },\n  "z": [1, 2]\n}\n'
  const after = addToJson(text, 'mcpServers', 'novo', { command: 'node' })
  assert.ok(after.includes('"outro": { "command": "x", "args": ["a", "b"] },\n'))
  assert.ok(after.includes('"z": [1, 2]'))
  assert.deepEqual(Object.keys(JSON.parse(after).mcpServers), ['outro', 'novo'])
})

test('JSON: mantém tab e quebra de linha do Windows', () => {
  const after = addToJson(
    '{\r\n\t"scripts": {\r\n\t\t"a": "b"\r\n\t}\r\n}\r\n',
    'scripts',
    'c',
    'd',
  )
  assert.equal(after, '{\r\n\t"scripts": {\r\n\t\t"a": "b",\r\n\t\t"c": "d"\r\n\t}\r\n}\r\n')
})

test('JSON: objeto vazio, ausente ou numa linha só também funciona', () => {
  for (const text of ['{}', '{"a":1}', '{ "s": {} }', '{"s":{"x":{"y":1}},"t":{"s":{}}}'])
    assert.equal(JSON.parse(addToJson(text, 's', 'k', 'v')).s.k, 'v')
  assert.throws(() => addToJson('{"s":[]}', 's', 'k', 'v'), /não é um objeto/)
  assert.throws(() => addToJson('[]', 's', 'k', 'v'))
})

test('MCP: cria, completa, respeita o que já está e para no que não lê', () => {
  assert.deepEqual(JSON.parse(mcpJson(null, 'web/')).mcpServers['baseline-ui'].args, [
    'web/node_modules/baseline-ui/dist/mcp.js',
  ])
  const own = '{"mcpServers":{"baseline-ui":{"command":"npx","args":["outra-coisa"]}}}'
  assert.equal(mcpJson(own, ''), own)
  assert.throws(() => mcpJson('{ // nota\n}', ''), /Acrescente à mão/)
})

test('AGENTS.md: o bloco entra no fim, é trocado no lugar, e o resto fica', () => {
  const block = agentRules({ appPath: 'web', check: 'npm run check:ui' })
  const once = withBlock('# Regras\n\nMinha regra.\n', block)
  assert.ok(once.startsWith('# Regras\n\nMinha regra.\n\n<!-- baseline-ui -->'))
  assert.equal(withBlock(once, block), once)
  const moved = withBlock(`${once}\nDepois.\n`, block.replace('Interface', 'Tela'))
  assert.ok(moved.includes('## Tela') && !moved.includes('## Interface'))
  assert.ok(moved.endsWith('\nDepois.\n') && moved.includes('Minha regra.'))
  assert.equal(
    withBlock('a\r\n', block)
      .split('\n')
      .every((l, i, all) => i === all.length - 1 || l.endsWith('\r')),
    true,
  )
  assert.throws(() => withBlock('<!-- baseline-ui -->\nsem fim', block), /sem par/)
})

test('CLAUDE.md que importa o AGENTS.md não precisa do bloco', () => {
  assert.ok(importsAgents('@AGENTS.md'))
  assert.ok(importsAgents('Leia @./AGENTS.md antes'))
  assert.ok(!importsAgents('veja AGENTS.md'))
})

test('package.json: um script só, e nunca por cima de outro', () => {
  const after = packageJson('{\n  "scripts": {\n    "dev": "vite"\n  }\n}\n', ['app', 'components'])
  assert.equal(JSON.parse(after).scripts['check:ui'], 'baseline-check app components')
  const own = '{"scripts":{"conferir":"tsc && baseline-check src"}}'
  assert.equal(packageJson(own, ['src']), own)
  assert.throws(() => packageJson('{"scripts":{"check:ui":"eslint"}}', ['src']), /Acrescente nele/)
})

test('as pastas vêm do script que já existe', () => {
  assert.deepEqual(foldersIn({ a: 'x && baseline-check app lib --since origin/main && y' }), [
    'app',
    'lib',
  ])
  assert.deepEqual(foldersIn({ a: 'baseline-check --since origin/main' }), ['src'])
  assert.equal(foldersIn({ a: 'vite' }), null)
})

test('workflow: atualiza o que o comando escreveu e respeita o editado', () => {
  const first = workflow(null, 'a: 1\n').text
  assert.equal(first, sign('a: 1\n'))
  assert.deepEqual(workflow(first, 'a: 1\n'), { text: first, edited: false })
  assert.equal(workflow(first, 'a: 2\n').text, sign('a: 2\n'))
  assert.equal(workflow(first.replaceAll('\n', '\r\n'), 'a: 1\n').edited, false)
  assert.equal(workflow(`${first}b: 2\n`, 'a: 2\n').edited, true)
  assert.equal(workflow('a: 1\n', 'a: 2\n').edited, true)
})

test('acha a conferência que o produto já faz, direto ou por script', () => {
  const find = (text, scripts) => alreadyChecked({ 'ci.yml': text }, scripts)
  assert.equal(find('- run: npx baseline-check src'), 'ci.yml')
  assert.equal(find('- run: npm run conferir', { conferir: 'baseline-check src' }), 'ci.yml')
  assert.equal(find('- run: pnpm build', { prebuild: 'baseline-check src' }), 'ci.yml')
  assert.equal(find('- run: npm run build:docs', { prebuild: 'baseline-check src' }), undefined)
  assert.equal(find('# npx baseline-check src\n- run: npm test'), undefined)
  assert.equal(find(sign('- run: npx baseline-check src\n')), undefined)
})

test('de onde o pacote é instalado', () => {
  assert.deepEqual(sourceOf(releaseUrl('0.18.0')), { kind: 'release', version: '0.18.0' })
  assert.equal(sourceOf('file:../../vendor/baseline-ui').kind, 'local')
  assert.equal(sourceOf('github:alehinjae/baseline-ui#v0.18.0').kind, 'other')
})

test('versões e changelog', () => {
  assert.ok(isNewer('0.10.0', '0.9.9') && isNewer('1.0.0', '0.99.0'))
  assert.ok(!isNewer('0.9.0', '0.9.0') && !isNewer('0.9.0', '0.10.0'))
  const log =
    '# C\n\n## [Não lançado]\n\nx\n\n## [0.3.0] — d\n\ntres\n\n## [0.2.0] — d\n\ndois\n\n## [0.1.0]\n\num\n'
  const text = changesBetween(log, '0.1.0', '0.3.0')
  assert.ok(text.startsWith('## [0.3.0]') && text.endsWith('dois'))
})

test('o texto do PR diz quando reprovou e corta o que é longo demais', () => {
  const body = prBody({
    from: '0.1.0',
    to: '0.2.0',
    changes: 'c',
    brand: null,
    check: { ok: false, output: 'x'.repeat(50_000) },
  })
  assert.match(body, /\*\*reprovou\*\*/)
  assert.ok(body.length < 30_000 && !body.includes('## Marca'))
})

test('as regras citam o comando que o produto tem', () => {
  assert.equal(checkCommand({}, ['src'], 'pnpm'), 'pnpm run check:ui')
  assert.equal(checkCommand({ conferir: 'baseline-check src' }, ['src'], 'npm'), 'npm run conferir')
  assert.equal(
    checkCommand({ prebuild: 'baseline-check app' }, ['app'], 'npm'),
    'npx baseline-check app',
  )
})
