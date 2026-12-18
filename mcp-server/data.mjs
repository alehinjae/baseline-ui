// Lê baseline.manifest.json, examples/, tokens/*.json e docs/guarantees.json
// por caminho relativo. Vale no repositório (mcp-server/) e no pacote
// instalado (dist/mcp.js), porque as duas pastas ficam no mesmo nível.
import { readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

function readJSON(relativePath) {
  return JSON.parse(readFileSync(join(root, relativePath), 'utf8'))
}

export function loadVersion() {
  return readJSON('package.json').version
}

export function loadManifest() {
  return readJSON('baseline.manifest.json')
}

export function loadExample(file) {
  return readFileSync(join(root, file), 'utf8')
}

export function loadTokens() {
  return {
    primitives: readJSON('tokens/primitives.json'),
    semantic: {
      light: readJSON('tokens/semantic.light.json'),
      dark: readJSON('tokens/semantic.dark.json'),
    },
  }
}

export function loadGuarantees() {
  return readJSON('docs/guarantees.json')
}
