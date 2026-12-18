import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { inspectCss } from './css-rules.mjs'

const read = (name) =>
  JSON.parse(readFileSync(new URL(`../tokens/${name}.json`, import.meta.url), 'utf8'))
const core = { primitives: read('primitives'), light: read('semantic.light') }
const problems = (css) => inspectCss('Teste', css, core).problems

for (const [what, css] of [
  ['cor em hexadecimal', 'color: #fff;'],
  ['cor pelo nome', 'background: red;'],
  ['medida', 'padding: 13px var(--bl-space-2);'],
  ['medida negativa dentro de calc', 'margin: calc(var(--bl-space-2) * -1 + 3px);'],
  ['duração', 'transition: opacity 0.2s linear;'],
  ['curva', 'transition-timing-function: ease-out;'],
  ['peso de letra', 'font-weight: 600;'],
  ['altura de linha', 'line-height: 1.5;'],
  ['camada', 'z-index: 10;'],
  ['última declaração sem ponto e vírgula', 'padding: 13px'],
  ['token que não existe', 'color: var(--bl-color-inventada);'],
  ['cor bruta', 'color: var(--bl-color-zinc-900);'],
]) {
  test(`reprova ${what}`, () => assert.equal(problems(`.bl-teste { ${css} }`).length, 1))
}

test('reprova largura de tela que não é breakpoint', () => {
  assert.equal(problems('@media (min-width: 700px) { .a { margin: 0; } }').length, 1)
  assert.deepEqual(problems('@media (min-width: 768px) { .a { margin: 0; } }'), [])
})

test('aceita tokens, linha de 1px, zero e medida relativa', () => {
  const css = `.bl-teste { border: 1px solid var(--bl-color-border); margin: 0; width: 100%;
    letter-spacing: -0.02em; transition: opacity var(--bl-duration-fast) linear; }`
  assert.deepEqual(problems(css), [])
})
