import assert from 'node:assert/strict'
import { test } from 'node:test'
import { compare, countProblems, growth, inspectList, shrink } from './exceptions.mjs'
import { inspectUsage } from './usage-rules.mjs'

const tokens = new Set(['--bl-color-accent', '--bl-space-1', '--bl-space-2', '--bl-radius-md'])
const run = (files) =>
  inspectUsage(
    Object.entries(files).map(([file, source]) => ({ file, source })),
    { tokens },
  )
const found = (files) => run(files).map((p) => `${p.rule} ${p.what}`)
const tsx = (body, head = '') =>
  found({
    'a.tsx': `import { Button, Field, Drawer } from 'baseline-ui'\n${head}\nexport const A = () => ${body}`,
  })
const css = (text, code = '') => found({ 'a.tsx': code, 'a.css': text })

test('o caso que deu origem à regra: atalho feito à mão, com barrinha copiada da Table', () => {
  assert.deepEqual(
    found({
      'a.tsx': `export const A = () => <ul className="atalhos"><li><button type="button" aria-pressed>Recentes</button></li></ul>`,
      'a.css': `.atalhos button[aria-pressed='true'] { box-shadow: inset var(--bl-space-1) 0 0 var(--bl-color-accent); }`,
    }),
    ['raw-element <button>', "invented-look .atalhos button[aria-pressed='true'] { box-shadow }"],
  )
})

test('elemento comum que já tem componente é recusado, por qualquer caminho', () => {
  assert.deepEqual(tsx('<table />'), ['raw-element <table>'])
  assert.deepEqual(tsx('<input type="radio" />'), ['raw-element <input[type=radio]>'])
  assert.deepEqual(tsx("createElement('button', {})"), ['raw-element <button>'])
  assert.deepEqual(tsx("React.createElement('select')"), ['raw-element <select>'])
  assert.deepEqual(tsx('<style>{`a{}`}</style>'), ['raw-element <style>'])
})

test('render troca o elemento de um componente, e só dele', () => {
  assert.deepEqual(tsx('<Field.Control render={<textarea rows={3} />} />'), [])
  assert.deepEqual(tsx('<Outro render={<textarea />} />'), ['raw-element <textarea>'])
  assert.deepEqual(tsx('<Drawer.Trigger render={<div><button /></div>} />'), [
    'raw-element <button>',
  ])
})

test('link, título, lista e campo escondido continuam livres', () => {
  assert.deepEqual(
    tsx('<main><h1>A</h1><ul><li><a href="/">b</a></li></ul><input type="hidden" /></main>'),
    [],
  )
})

test('controle disfarçado e outra biblioteca são recusados', () => {
  assert.deepEqual(tsx('<div role="tab" />'), ['fake-control <div role="tab">'])
  assert.deepEqual(tsx('<span onClick={f} />'), ['fake-control <span onClick>'])
  assert.deepEqual(tsx('null', "import * as D from '@radix-ui/react-dialog'"), [
    'other-library @radix-ui/react-dialog',
  ])
})

test('estilo por cima de componente: posição passa, aparência não', () => {
  assert.deepEqual(css('.x .bl-button { flex: 1; margin-block-start: var(--bl-space-2); }'), [])
  assert.deepEqual(css('.x .bl-button { padding: var(--bl-space-2); }'), [
    'component-override .x .bl-button { padding }',
  ])
  assert.deepEqual(css('[data-bl-variant] { color: inherit; }').length, 1)
})

test('a classe posta num componente conta como o componente', () => {
  const code = (c) =>
    `import { Button } from 'baseline-ui'\nexport const A = () => <Button className={${c}} />`
  const style = '.meu { background: var(--bl-color-accent); }'
  for (const c of ['"meu"', "on ? 'meu' : ''", '`largo ${on ? "meu" : ""}`', 'estilo.meu'])
    assert.deepEqual(css(style, code(c)), ['component-override .meu { background }'], c)
  assert.deepEqual(css('.meu { color: inherit }', code("tipo === 'meu' ? 'a' : 'b'")), [])
})

test('peça própria pode se organizar, mas não ganhar fundo, borda ou sombra', () => {
  assert.deepEqual(
    css('.x { display: grid; gap: var(--bl-space-2); padding: var(--bl-space-1); }'),
    [],
  )
  assert.deepEqual(css('.x { border: 0; background: none; }'), [])
  assert.deepEqual(css('.x { border-radius: var(--bl-radius-md); }'), [
    'invented-look .x { border-radius }',
  ])
  assert.deepEqual(css('@media (width > 1px) { .x::before { outline: 1px solid } }').length, 1)
})

test('valor solto e token que não existe', () => {
  assert.deepEqual(css('.x { color: #fff; }'), ['raw-value .x { color: #fff }'])
  assert.deepEqual(css('.x { font-size: 13px; }'), ['raw-value .x { font-size: 13px }'])
  assert.deepEqual(css('.x { padding: 3px; }'), ['raw-value .x { padding: 3px }'])
  assert.deepEqual(css('.x { transition: opacity 200ms; }'), ['raw-value .x { transition: 200ms }'])
  assert.deepEqual(css('.x { color: var(--bl-color-acent); }'), ['unknown-token --bl-color-acent'])
  assert.deepEqual(css('.x { max-width: 640px; grid-template-columns: 128px 1fr; }'), [])
})

test('token só muda no arquivo de marca', () => {
  assert.equal(css(':root { --bl-color-accent: var(--bl-space-1); }').length, 1)
  assert.deepEqual(css('@layer baseline.theme { :root { --bl-color-accent: #123456; } }'), [])
})

test('atributo style segue as mesmas regras', () => {
  assert.deepEqual(tsx("<div style={{ inlineSize: '40%' }} />"), [])
  assert.deepEqual(tsx("<div style={{ backgroundColor: 'red' }} />"), [
    'inline-style <div> background-color',
  ])
  assert.deepEqual(tsx('<Button style={{ padding: 4 }} />'), ['inline-style <Button> padding'])
  assert.deepEqual(tsx('<Button style={tudo} />'), ['inline-style <Button> style'])
})

test('arquivo quebrado dá erro, e não passa como conferido', () => {
  assert.throws(() => run({ 'a.css': '.x { color: ' }), /a\.css/)
})

const p = (what, line = 1) => ({ rule: 'raw-element', file: 'a.tsx', what, line, why: '' })
const key = 'a.tsx | raw-element | <button>'

test('a pendência antiga passa; uma a mais, não', () => {
  const list = { debt: { [key]: 1 }, approved: [] }
  assert.deepEqual(compare([p('<button>')], list), { fresh: [], stale: [] })
  assert.equal(compare([p('<button>'), p('<button>', 9)], list).fresh.length, 2)
  assert.equal(compare([p('<button>'), p('<table>')], list).fresh.length, 1)
})

test('o que foi resolvido tem de sair da lista, que nunca cresce sozinha', () => {
  const list = { debt: { [key]: 2 }, approved: [] }
  assert.deepEqual(compare([p('<button>')], list).stale, [{ key, allowed: 2, now: 1 }])
  assert.deepEqual(shrink([p('<button>'), p('<table>')], list).debt, { [key]: 1 })
  assert.deepEqual(shrink([], list).debt, {})
  assert.deepEqual(countProblems([p('<button>'), p('<button>')]), { [key]: 2 })
})

test('exceção aprovada precisa de motivo, e o crescimento da lista aparece', () => {
  const item = { file: 'a.tsx', rule: 'raw-element', what: '<button>' }
  assert.equal(inspectList({ approved: [{ ...item, reason: 'ok' }] }).length, 1)
  const list = { debt: {}, approved: [{ ...item, reason: 'falta um componente de menu' }] }
  assert.deepEqual(inspectList(list), [])
  assert.deepEqual(compare([p('<button>')], list), { fresh: [], stale: [] })
  assert.deepEqual(growth({ debt: { [key]: 1 } }, { debt: { [key]: 2 } }), [key])
  assert.deepEqual(growth({ debt: {} }, list), [key])
  assert.deepEqual(growth({ debt: { [key]: 2 } }, { debt: { [key]: 1 } }), [])
})
