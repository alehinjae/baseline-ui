import manifest from '../../../baseline.manifest.json'
import guia from '../../../mcp-server/README.md?raw'

// As instruções vêm do guia do MCP: se ele mudar de formato, o build falha em
// vez de o site ensinar um caminho antigo.
const texto = guia.replaceAll('\r\n', '\n')

function bloco(linguagem: string) {
  const achado = texto.match(new RegExp('( *)```' + linguagem + '\\n([\\s\\S]*?)\\n *```'))
  if (!achado) throw new Error(`mcp-server/README.md sem bloco ${linguagem}`)
  return achado[2].replaceAll(new RegExp(`^${achado[1]}`, 'gm'), '')
}

export const configuracao = bloco('json')
export const instrucao = bloco('md')

export const ferramentas = [...texto.matchAll(/^- `([^`]+)`: ([\s\S]*?)(?=\n- |\n\n)/gm)].map(
  ([, nome, descricao]) => ({
    nome,
    /** `get_component(name)` vira `get-component`, a chave no catálogo de textos */
    chave: nome.replace(/\(.*$/, '').replaceAll('_', '-'),
    descricao: descricao[0].toUpperCase() + descricao.slice(1).replace(/\s+/g, ' '),
  }),
)
if (ferramentas.length === 0) throw new Error('mcp-server/README.md sem a lista de tools')

export const instalar = `npm install github:alehinjae/baseline-ui#v${manifest.version}`

/** o comando que confere a tela pronta: docs/check.md */
export const conferir = 'npx baseline-check src'

export const trocas: { name: string; instead: string }[] = manifest.notAvailable
