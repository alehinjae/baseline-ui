// Junta o servidor MCP e as bibliotecas dele em dist/mcp.js (ADR 0015): quem
// instala o baseline-ui roda o servidor sem baixar o SDK do MCP.
// dist/ e mcp-server/ ficam no mesmo nível, então o caminho relativo de
// mcp-server/data.mjs até os dados vale nos dois lugares.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

const { metafile } = await build({
  absWorkingDir: root,
  entryPoints: ['mcp-server/index.mjs'],
  outfile: 'dist/mcp.js',
  bundle: true,
  platform: 'node',
  format: 'esm',
  target: 'node20',
  minify: true,
  metafile: true,
  logLevel: 'warning',
})

// as licenças das bibliotecas embutidas exigem que o aviso vá junto
const packages = new Map()
for (const input of Object.keys(metafile.outputs['dist/mcp.js'].inputs)) {
  const match = input.match(/^(.*node_modules\/(?:@[^/]+\/)?[^/]+)\//)
  if (!match) continue
  const pkg = JSON.parse(readFileSync(join(root, match[1], 'package.json'), 'utf8'))
  packages.set(`${pkg.name}@${pkg.version} (${pkg.license})`, join(root, match[1]))
}
const notices = [...packages].sort().map(([title, dir]) => {
  const file = readdirSync(dir).find((f) => /^licen[cs]e/i.test(f))
  if (!file) throw new Error(`${title} não traz arquivo de licença`)
  return `${title}\n\n${readFileSync(join(dir, file), 'utf8').trim()}`
})
writeFileSync(join(root, 'dist/mcp.LICENSES.txt'), `${notices.join('\n\n---\n\n')}\n`)

console.log(`dist/mcp.js: servidor MCP com ${packages.size} bibliotecas embutidas`)
