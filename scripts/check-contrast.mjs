// Falha o build se um par de cores não tiver o contraste mínimo. Os pares e a
// conta ficam em contrast.mjs.
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { measureContrast } from './contrast.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const read = (name) => JSON.parse(readFileSync(join(root, 'tokens', name), 'utf8'))

const primitives = read('primitives.json')
const modes = { light: read('semantic.light.json'), dark: read('semantic.dark.json') }

let failed = false
for (const [mode, semantic] of Object.entries(modes)) {
  console.log(`\n${mode}:`)
  for (const { ok, ratio, min, fg, bg, context } of measureContrast(primitives, semantic)) {
    if (!ok) failed = true
    console.log(
      `  ${ok ? 'ok  ' : 'FAIL'} ${ratio.toFixed(2).padStart(5)}:1 (min ${min}) ` +
        `${fg} sobre ${bg} — ${context}`,
    )
  }
}

if (failed) {
  console.error('\nContraste insuficiente — ajuste os tokens semânticos.')
  process.exit(1)
}
console.log('\ncontraste ok: todos os pares atendem WCAG AA nos dois modos')
