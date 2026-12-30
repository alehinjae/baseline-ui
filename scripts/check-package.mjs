// Prova que o pacote publicado funciona fora deste repositório: empacota,
// abre numa pasta temporária sem node_modules e usa o servidor MCP de lá pelo
// protocolo real. Pega o erro que os outros testes não veem: arquivo que
// existe no repositório mas ficou fora de `files` no package.json.
// Roda depois do build (`npm run check-package`).
import { execFileSync, execSync, spawnSync } from 'node:child_process'
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const manifest = JSON.parse(readFileSync(join(root, 'baseline.manifest.json'), 'utf8'))
const { version } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
const errors = []
const check = (ok, message) => ok || errors.push(message)

const temp = mkdtempSync(join(tmpdir(), 'baseline-ui-'))
const client = new Client({ name: 'check-package', version })
try {
  // o .tgz é achado na pasta, e não na saída do comando: o npm 10 roda o build
  // mesmo com --ignore-scripts e mistura o texto dele com o JSON
  execSync(`npm pack --ignore-scripts --pack-destination "${temp}"`, {
    cwd: root,
    stdio: ['ignore', 'ignore', 'inherit'],
  })
  const filename = readdirSync(temp).find((f) => f.endsWith('.tgz'))
  const { size } = statSync(join(temp, filename))
  // nome relativo + cwd: o tar do Git no Windows lê "C:" como nome de máquina
  execFileSync('tar', ['-xzf', filename], { cwd: temp })
  const pkg = join(temp, 'package')

  // 1 — links relativos dos guias apontam para arquivos que foram junto
  const guides = readdirSync(pkg, { recursive: true, encoding: 'utf8' })
    .filter((f) => /\.(md|txt)$/.test(f) && !f.endsWith('LICENSES.txt'))
    .map((f) => f.replaceAll('\\', '/'))
  for (const guide of ['AGENTS.md', 'llms.txt', 'docs/components/README.md']) {
    check(guides.includes(guide), `${guide} não foi no pacote`)
  }
  for (const guide of guides) {
    const text = readFileSync(join(pkg, guide), 'utf8').replace(/```[\s\S]*?```/g, '')
    for (const [, target] of text.matchAll(/\]\((?!\w+:|#)([^)#\s]+)/g)) {
      check(existsSync(join(pkg, dirname(guide), target)), `${guide} aponta para ${target}`)
    }
  }

  // 2 — os componentes, o CSS e o comando de marca funcionam fora daqui
  for (const file of ['dist/index.js', 'dist/index.d.ts', 'dist/styles.css']) {
    check(existsSync(join(pkg, file)), `${file} não foi no pacote`)
  }
  // cada componente é um arquivo, e o vizinho que ele importa precisa ter ido junto
  const modules = readdirSync(join(pkg, 'dist'), { recursive: true, encoding: 'utf8' })
    .map((f) => `dist/${f.replaceAll('\\', '/')}`)
    .filter((f) => f === 'dist/index.js' || /^dist\/components\/.*\.js$/.test(f))
  check(modules.length > Object.keys(manifest.components).length, 'faltam componentes em dist/')
  for (const file of modules) {
    const code = readFileSync(join(pkg, file), 'utf8')
    for (const [, target] of code.matchAll(/^(?:import|export)\b[^'"]*["'](\.[^'"]+)["']/gm)) {
      check(existsSync(join(pkg, dirname(file), target)), `${file} importa ${target}, que não foi`)
    }
  }
  const brandCss = join(temp, 'marca.css')
  execFileSync(
    process.execPath,
    [join(pkg, 'dist/theme.js'), join(pkg, 'examples/theme/feira.theme.json'), brandCss],
    { stdio: ['ignore', 'ignore', 'inherit'] },
  )
  check(
    readFileSync(brandCss, 'utf8').includes('@layer baseline.theme'),
    'baseline-theme não gerou o CSS da marca',
  )

  // o comando de conferência reprova uma peça feita à mão, sem node_modules
  const screen = join(temp, 'tela')
  mkdirSync(screen)
  writeFileSync(join(screen, 'a.tsx'), 'export const A = () => <button>Oi</button>')
  writeFileSync(join(screen, 'a.css'), '.x { border: 0 }')
  const checked = spawnSync(process.execPath, [join(pkg, 'dist/check.js'), 'tela'], {
    cwd: temp,
    encoding: 'utf8',
  })
  check(
    checked.status === 1 && checked.stderr.includes('use Button'),
    `baseline-check não reprovou o botão feito à mão: ${checked.stderr}`,
  )

  // o comando que liga tudo acha o de conferência ao lado dele e grava num produto
  const product = join(temp, 'produto')
  mkdirSync(join(product, 'src'), { recursive: true })
  writeFileSync(join(product, 'src/a.tsx'), 'export const A = () => <button>Oi</button>')
  writeFileSync(join(product, 'package.json'), '{"dependencies":{"baseline-ui":"file:../package"}}')
  execFileSync('git', ['init', '-q'], { cwd: product })
  execFileSync('git', ['add', '-A'], { cwd: product, stdio: 'ignore' })
  // o comando só grava por cima do que já está guardado no git
  execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', 'commit', '-qm', 'a'], {
    cwd: product,
    stdio: 'ignore',
  })
  const started = spawnSync(process.execPath, [join(pkg, 'dist/init.js'), 'src', '--write'], {
    cwd: product,
    encoding: 'utf8',
  })
  check(
    started.status === 0 &&
      existsSync(join(product, '.mcp.json')) &&
      existsSync(join(product, 'baseline.exceptions.json')),
    `baseline-init não ligou o produto: ${started.stderr}`,
  )

  // 3 — o servidor sobe sem node_modules e responde com os dados do pacote
  await client.connect(
    new StdioClientTransport({
      command: process.execPath,
      args: [join(pkg, 'dist/mcp.js')],
      // fora da pasta temporária: no Windows, o processo travaria a limpeza
      cwd: tmpdir(),
    }),
  )
  const call = async (name, args = {}) => {
    const result = await client.callTool({ name, arguments: args })
    const [{ text }] = result.content
    // erro não tratado chega como texto puro, sem JSON
    if (!/^[{[]/.test(text)) throw new Error(`${name} falhou: ${text}`)
    return { ...result, data: JSON.parse(text) }
  }
  check(client.getServerVersion().version === version, 'servidor informa versão errada')
  check(Boolean(client.getInstructions()), 'servidor não manda instruções de uso')
  const tools = (await client.listTools()).tools.map((t) => t.name).sort()
  check(
    tools.join() === 'get_component,get_guarantees,get_tokens,list_components',
    `tools inesperadas: ${tools.join(', ')}`,
  )
  const listed = (await call('list_components')).data.map((c) => c.name)
  const names = Object.keys(manifest.components)
  check(listed.join() === names.join(), `lista difere do manifest: ${listed.join(', ')}`)
  for (const name of names) {
    const { data } = await call('get_component', { name })
    check(
      data.usage?.examples?.every((e) => e.code?.includes("from 'baseline-ui'")),
      `get_component("${name}") veio sem o código dos exemplos`,
    )
  }
  check((await call('get_component', { name: 'Modal' })).isError, 'nome inexistente não deu erro')
  check((await call('get_tokens')).data.semantic?.dark, 'get_tokens veio sem o modo escuro')
  const { hitArea } = (await call('get_guarantees', { component: 'Switch' })).data
  check(hitArea?.guarantee.includes('44x44'), 'get_guarantees não trouxe a do Switch')

  if (!errors.length)
    console.log(
      `pacote ok: ${Math.round(size / 1024)} kB, ${guides.length} guias sem link quebrado, MCP ${version} respondeu sem node_modules`,
    )
} catch (error) {
  errors.push(error.message)
} finally {
  await client.close()
  rmSync(temp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
}

if (errors.length) {
  console.error('pacote com problema:')
  for (const e of errors) console.error(`  - ${e}`)
  process.exit(1)
}
