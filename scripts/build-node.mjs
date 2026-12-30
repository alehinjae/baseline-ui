// Junta o servidor MCP e as bibliotecas dele em dist/mcp.js (ADR 0015): quem
// instala o baseline-ui roda o servidor sem baixar o SDK do MCP.
// dist/ e mcp-server/ ficam no mesmo nível, então o caminho relativo de
// mcp-server/data.mjs até os dados vale nos dois lugares.
// O mesmo vale para dist/theme.js, o comando baseline-theme (ADR 0018), e para
// dist/check.js e dist/init.js, os comandos baseline-check (ADR 0032) e
// baseline-init (ADR 0035).
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

const bundle = (entry, outfile, options) =>
  build({
    absWorkingDir: root,
    entryPoints: [entry],
    outfile,
    bundle: true,
    platform: 'node',
    format: 'esm',
    target: 'node20',
    minify: true,
    metafile: true,
    logLevel: 'warning',
    ...options,
  })

const { metafile } = await bundle('mcp-server/index.mjs', 'dist/mcp.js')
await bundle('scripts/theme-cli.mjs', 'dist/theme.js')
await bundle('scripts/init-cli.mjs', 'dist/init.js')
// o PostCSS pede módulos do Node com require, que não existe em ESM
const checker = await bundle('scripts/check-cli.mjs', 'dist/check.js', {
  banner: {
    js: "import { createRequire as bl } from 'node:module';const require = bl(import.meta.url);",
  },
})

// as licenças das bibliotecas embutidas exigem que o aviso vá junto
const packages = new Map()
const inputs = {
  ...metafile.outputs['dist/mcp.js'].inputs,
  ...checker.metafile.outputs['dist/check.js'].inputs,
}
for (const input of Object.keys(inputs)) {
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

console.log(
  `dist/mcp.js, dist/theme.js, dist/check.js e dist/init.js prontos, com ${packages.size} bibliotecas embutidas`,
)
