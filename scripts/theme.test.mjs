import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { compileTheme } from './theme.mjs'

const read = (path) => JSON.parse(readFileSync(new URL(`../${path}`, import.meta.url), 'utf8'))
const core = {
  primitives: read('tokens/primitives.json'),
  light: read('tokens/semantic.light.json'),
  dark: read('tokens/semantic.dark.json'),
}
const feira = read('examples/theme/feira.theme.json')
const v = ($value) => ({ $value })
const brand = (parts) => compileTheme({ name: 'teste', ...parts }, core)

test('a marca de exemplo compila e só entra na camada do tema', () => {
  const { css } = compileTheme(feira, core)
  assert.match(css, /@layer baseline\.theme \{/)
  assert.match(css, /--bl-color-accent: var\(--bl-color-garrafa-800\);/)
  assert.match(css, /--bl-radius-md: 2px;/)
})

test('attribute prende a marca a data-bl-brand', () => {
  const { css } = compileTheme(feira, core, { attribute: true })
  assert.equal(css.match(/^\s*:root(?!\[data-bl-brand='feira'\])/gm), null)
})

test('marca só com formas não precisa repetir as cores', () => {
  const { css } = brand({ primitives: { radius: { md: v('0px') } } })
  assert.match(css, /--bl-radius-md: 0px;/)
  assert.doesNotMatch(css, /color/)
})

const cinza = { color: { cinza: v('#999999') } }
const texto = { color: { text: v('{color.cinza}') } }
test('trocar só a letra do texto leva os títulos junto; com as duas, cada uma vale', () => {
  const sans = { sans: { $value: ['Arial'] } }
  assert.match(brand({ primitives: { font: sans } }).css, /--bl-font-heading: Arial/)
  const both = { ...sans, heading: { $value: ['Georgia'] } }
  assert.match(brand({ primitives: { font: both } }).css, /--bl-font-heading: Georgia/)
})

for (const [what, parts, message] of [
  [
    'contraste baixo',
    { primitives: cinza, light: texto, dark: texto },
    /contraste 2\.\d+ no light, mínimo 4\.5: color\.text sobre color\.bg /,
  ],
  [
    'cor mudada só no claro',
    { primitives: cinza, light: texto },
    /no claro e no escuro: color\.text/,
  ],
  [
    'alvo de toque',
    { primitives: { size: { 'control-touch': v('30px') } } },
    /igual em toda marca/,
  ],
  ['anel de foco', { primitives: { 'focus-ring': { width: v('0px') } } }, /igual em toda marca/],
  ['letra de campo pequena', { primitives: { 'font-size': { lg: v('14px') } } }, /iPhone/],
  [
    'token que não existe',
    { primitives: { radius: { xl: v('20px') } } },
    /nenhum componente usaria/,
  ],
  ['cor do baseline-ui', { primitives: { color: { white: v('#eeeeee') } } }, /já existe/],
  ['valor de outro tipo', { primitives: { radius: { md: v('1rem') } } }, /medida em px/],
  ['semântico que não existe', { light: { color: { marca: v('{color.white}') } } }, /não existe/],
  ['semântico sem alias', { light: { color: { bg: v('#ffffff') } } }, /deve ser alias/],
  ['campo desconhecido', { colors: {} }, /campo desconhecido: colors/],
  ['nome com espaço', { name: 'Minha Marca' }, /name precisa/],
]) {
  test(`reprova ${what}`, () => assert.throws(() => brand(parts), message))
}
