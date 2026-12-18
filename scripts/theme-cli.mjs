#!/usr/bin/env node
// baseline-theme <marca.json> <saida.css>
// Vai pronto no pacote, em dist/theme.js. tokens/ fica um nível acima nos dois
// lugares, então o caminho relativo vale aqui e lá.
import { readFileSync, writeFileSync } from 'node:fs'
import { compileTheme } from './theme.mjs'

const [input, output] = process.argv.slice(2)
if (!input || !output) {
  console.error('Uso: baseline-theme <marca.json> <saida.css>')
  process.exit(1)
}

const read = (file) => JSON.parse(readFileSync(file, 'utf8'))
const core = (name) => read(new URL(`../tokens/${name}`, import.meta.url))

try {
  const { name, css, contrast } = compileTheme(read(input), {
    primitives: core('primitives.json'),
    light: core('semantic.light.json'),
    dark: core('semantic.dark.json'),
  })
  writeFileSync(output, css)
  const pairs = contrast.light.length
  console.log(`${output}: marca ${name}, ${pairs} pares de cor conferidos no claro e no escuro`)
} catch (error) {
  console.error(`${input} tem problema:`)
  for (const line of error.message.split('\n')) console.error(`  - ${line}`)
  process.exit(1)
}
