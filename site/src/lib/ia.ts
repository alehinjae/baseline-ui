import manifest from '../../../baseline.manifest.json'
import guia from '../../../mcp-server/README.md?raw'

// A lista de tools vem do guia do MCP: se ele mudar de formato, o build falha em
// vez de o site ensinar um caminho antigo.
const texto = guia.replaceAll('\r\n', '\n')

/** o comando que liga tudo num produto: docs/setup.md */
export const ligar = 'npx baseline-init src --write'

export const ferramentas = [...texto.matchAll(/^- `([^`]+)`: ([\s\S]*?)(?=\n- |\n\n)/gm)].map(
  ([, nome, descricao]) => ({
    nome,
    /** `get_component(name)` vira `get-component`, a chave no catálogo de textos */
    chave: nome.replace(/\(.*$/, '').replaceAll('_', '-'),
    descricao: descricao[0].toUpperCase() + descricao.slice(1).replace(/\s+/g, ' '),
  }),
)
if (ferramentas.length === 0) throw new Error('mcp-server/README.md sem a lista de tools')

/** o pacote pronto da versão (ADR 0020): é o que recebe o aviso de versão nova */
export const instalar = `npm install https://github.com/alehinjae/baseline-ui/releases/download/v${manifest.version}/baseline-ui-${manifest.version}.tgz`

/** o comando que confere a tela pronta: docs/check.md */
export const conferir = 'npx baseline-check src'

export const trocas: { name: string; instead: string }[] = manifest.notAvailable
