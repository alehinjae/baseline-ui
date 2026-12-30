// As mudanças do baseline-init nos arquivos do produto: texto entra, texto sai.
// Nada aqui toca no disco. Quem não sabe completar um arquivo lança um erro com o
// trecho para colar, e o comando para sem gravar nada (spec 0022).
import { createHash } from 'node:crypto'
import { isDeepStrictEqual } from 'node:util'

const OPEN = '<!-- baseline-ui -->'
const CLOSE = '<!-- /baseline-ui -->'

const eolOf = (text) => (text?.includes('\r\n') ? '\r\n' : '\n')
const lf = (text) => text.replaceAll('\r\n', '\n')

/**
 * Acrescenta uma chave a um objeto do JSON sem reescrever o resto do arquivo.
 * Se o encaixe não der exatamente o resultado esperado, reescreve com a mesma
 * indentação.
 */
export function addToJson(text, parent, key, value) {
  const eol = eolOf(text)
  const source = lf(text)
  const data = JSON.parse(source)
  const isObject = (v) => v && typeof v === 'object' && !Array.isArray(v)
  if (!isObject(data) || (data[parent] !== undefined && !isObject(data[parent])))
    throw new Error(`"${parent}" não é um objeto`)
  const expected = { ...data, [parent]: { ...data[parent], [key]: value } }
  const indent = source.match(/^([ \t]+)"/m)?.[1] ?? '  '
  const piece = JSON.stringify(value, null, indent).replaceAll('\n', `\n${indent}${indent}`)
  let result
  const place = source.match(new RegExp(`^${indent}"${parent}"\\s*:\\s*\\{`, 'm'))
  if (place && Object.keys(data[parent]).length) {
    // depois da última chave, para não mexer na ordem do produto
    const start = place.index + place[0].length
    const end = source.indexOf(`\n${indent}}`, start)
    if (end > 0)
      result = `${source.slice(0, end)},\n${indent}${indent}${JSON.stringify(key)}: ${piece}${source.slice(end)}`
  }
  const same = (candidate) => {
    try {
      return isDeepStrictEqual(JSON.parse(candidate), expected)
    } catch {
      return false
    }
  }
  if (!result || !same(result)) result = `${JSON.stringify(expected, null, indent)}\n`
  return result.replaceAll('\n', eol)
}

/** O servidor MCP. `path` é o caminho do pacote a partir da pasta do arquivo. */
export function mcpJson(text, path) {
  const server = { command: 'node', args: [`${path}node_modules/baseline-ui/dist/mcp.js`] }
  if (text === null)
    return `${JSON.stringify({ mcpServers: { 'baseline-ui': server } }, null, 2)}\n`
  let current
  try {
    current = JSON.parse(text)
  } catch {
    throw new Error(
      `não é um JSON válido. Acrescente à mão em mcpServers:\n"baseline-ui": ${JSON.stringify(server)}`,
    )
  }
  // já ligado, do jeito que o produto escolheu
  if (current?.mcpServers?.['baseline-ui']) return text
  return addToJson(text, 'mcpServers', 'baseline-ui', server)
}

/** Como se confere a tela neste produto: o script dele, se já tiver um. */
export function checkCommand(scripts = {}, folders, manager) {
  const own = Object.keys(scripts).filter((name) => /\bbaseline-check\b/.test(scripts[name]))
  if (!own.length) return `${manager} run check:ui`
  // prebuild não se chama sozinho
  const name = own.find((n) => !/^(pre|post)/.test(n))
  if (name) return `${manager} run ${name}`
  return `${manager === 'pnpm' ? 'pnpm exec' : 'npx'} baseline-check ${folders.join(' ')}`
}

export function agentRules({ appPath, check }) {
  const inApp = appPath ? ` em \`${appPath}/\`` : ''
  const path = appPath ? `${appPath}/` : ''
  return `${OPEN}

## Interface: baseline-ui

Bloco escrito pelo \`baseline-init\`, que o atualiza. Escreva as regras do produto fora dele.

- Antes de criar ou mudar uma tela, consulte o MCP \`baseline-ui\`: \`list_components\` e
  depois \`get_component\` para cada componente usado. Sem o MCP, leia
  \`${path}node_modules/baseline-ui/docs/components/README.md\`.
- Antes de terminar, rode \`${check}\`${inApp}. Se reprovar, troque pela
  peça que existe.
- A peça não existe? Pare e pergunte à pessoa dona do produto. Não crie a peça na tela,
  não acrescente exceção por conta própria e não apague a lista de exceções.

${CLOSE}`
}

/** Troca o bloco do baseline-ui, ou o põe no fim. O resto do texto não muda. */
export function withBlock(text, block) {
  if (text === null) return `${block}\n`
  const eol = eolOf(text)
  const source = lf(text)
  const parts = [source.split(OPEN).length - 1, source.split(CLOSE).length - 1]
  const start = source.indexOf(OPEN)
  const end = source.indexOf(CLOSE)
  if (parts[0] !== parts[1] || parts[0] > 1 || end < start)
    throw new Error(`tem a marca ${OPEN} sem par, ou repetida. Deixe um bloco só, ou nenhum`)
  const result =
    start < 0
      ? `${source.trimEnd()}${source.trim() ? '\n\n' : ''}${block}\n`
      : source.slice(0, start) + block + source.slice(end + CLOSE.length)
  return result.replaceAll('\n', eol)
}

export const importsAgents = (text) => /(^|\s)@(\.\/)?AGENTS\.md\b/m.test(text)

/** O script de conferência. Se algum script já chama o baseline-check, nada muda. */
export function packageJson(text, folders) {
  const { scripts = {} } = JSON.parse(text)
  if (Object.values(scripts).some((s) => /\bbaseline-check\b/.test(s))) return text
  const command = `baseline-check ${folders.join(' ')}`
  if (scripts['check:ui'])
    throw new Error(`já tem um script "check:ui" com outra coisa. Acrescente nele: ${command}`)
  return addToJson(text, 'scripts', 'check:ui', command)
}

const digest = (body) => createHash('sha256').update(body).digest('hex').slice(0, 12)
const HEADER = /^# baseline-init ([0-9a-f]{12})\n/

/** Assina o workflow, para saber depois se alguém o editou. */
export const sign = (body) => `# baseline-init ${digest(body)}\n${body}`

/** `edited` diz que o produto mudou o arquivo: aí ele é do produto, e fica como está. */
export function workflow(text, body) {
  if (text === null) return { text: sign(body), edited: false }
  const source = lf(text)
  const mark = source.match(HEADER)
  if (!mark || mark[1] !== digest(source.slice(mark[0].length))) return { text, edited: true }
  return source === sign(body)
    ? { text, edited: false }
    : { text: sign(body).replaceAll('\n', eolOf(text)), edited: false }
}

/** O produto já confere a tela num workflow dele, direto ou por um script? */
export function alreadyChecked(workflows, scripts = {}) {
  const names = Object.entries(scripts)
    .filter(([, s]) => /\bbaseline-check\b/.test(s))
    // prebuild roda junto com build
    .flatMap(([name]) => [name, name.replace(/^(pre|post)/, '')])
  return Object.entries(workflows).find(([, text]) => {
    if (HEADER.test(lf(text))) return false
    const code = text.replace(/^\s*#.*$/gm, '')
    return (
      /\bbaseline-check\b/.test(code) ||
      names.some((name) =>
        new RegExp(`\\b(npm|pnpm) (run )?${name.replace(/[^\w-]/g, '\\$&')}(?![\\w:-])`).test(code),
      )
    )
  })?.[0]
}
