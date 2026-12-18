// Falha o build se o CSS de um componente tiver um valor solto ou se o manifest
// não listar exatamente os tokens que ele usa. Sem isto, a regra "só tokens"
// dependia de alguém reparar, e uma marca nova deixava pedaços para trás.
// As regras e as exceções ficam em css-rules.mjs.
import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { ALLOWED, inspectCss } from './css-rules.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const read = (p) => readFileSync(join(root, p), 'utf8')
const core = {
  primitives: JSON.parse(read('tokens/primitives.json')),
  light: JSON.parse(read('tokens/semantic.light.json')),
}
const { components } = JSON.parse(read('baseline.manifest.json'))

const errors = []
const unused = new Set(Object.keys(ALLOWED))
for (const entry of readdirSync(join(root, 'src'), { recursive: true, encoding: 'utf8' })) {
  const file = entry.replaceAll('\\', '/')
  // tokens.css é gerado; reduced-motion.css zera as durações de propósito
  if (!file.endsWith('.css') || ['tokens.css', 'reduced-motion.css'].includes(file)) continue
  const name = file.match(/([^/]+)\.css$/)[1]
  const { problems, tokens, exceptions } = inspectCss(name, read(`src/${file}`), core)
  errors.push(...problems.map((p) => `src/${file}: ${p}`))
  for (const key of exceptions) unused.delete(key)

  // ButtonLink usa o CSS do Button
  if (!components[name] || name === 'ButtonLink') continue
  const listed = new Set(components[name].tokens)
  for (const t of tokens)
    if (!listed.has(t)) errors.push(`src/${file}: usa ${t}, que falta no manifest`)
  for (const t of listed)
    if (!tokens.has(t)) errors.push(`src/${file}: não usa ${t}, que está no manifest`)
}
for (const key of unused) errors.push(`exceção sem uso em css-rules.mjs: ${key}`)

if (errors.length) {
  console.error('CSS com problema:')
  for (const e of errors) console.error(`  - ${e}`)
  process.exit(1)
}
console.log(`css ok: só tokens, com ${Object.keys(ALLOWED).length} exceções justificadas`)
