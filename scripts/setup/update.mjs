// A troca para a versão nova, dentro do workflow do produto (ADR 0035).
// Roda sem permissão de escrita: deixa a diferença e o texto do PR numa pasta.

const parts = (version) => version.split('.').map(Number)

export const isNewer = (candidate, current) => {
  const a = parts(candidate)
  const b = parts(current)
  const i = a.findIndex((n, k) => n !== b[k])
  return i >= 0 && a[i] > b[i]
}

/** O trecho do changelog depois de `from`, até `to`. */
export function changesBetween(changelog, from, to) {
  return changelog
    .replaceAll('\r\n', '\n')
    .split(/^(?=## \[)/m)
    .filter((section) => {
      const version = section.match(/^## \[(\d+\.\d+\.\d+)\]/)?.[1]
      return version && isNewer(version, from) && !isNewer(version, to)
    })
    .join('')
    .trim()
}

export async function latestVersion() {
  const token = process.env.GITHUB_TOKEN
  const response = await fetch(
    'https://api.github.com/repos/alehinjae/baseline-ui/releases/latest',
    {
      headers: {
        accept: 'application/vnd.github+json',
        'user-agent': 'baseline-init',
        ...(token && { authorization: `Bearer ${token}` }),
      },
      signal: AbortSignal.timeout(20_000),
    },
  )
  if (!response.ok) throw new Error(`o GitHub respondeu ${response.status} ao procurar a versão`)
  const version = (await response.json()).tag_name?.match(/^v(\d+\.\d+\.\d+)$/)?.[1]
  if (!version) throw new Error('a última versão no GitHub não tem um número reconhecível')
  return version
}

const LIMIT = 20_000
const cut = (text) =>
  text.length > LIMIT ? `${text.slice(0, LIMIT)}\n\n(cortado: texto longo demais)` : text

export function prBody({ from, to, changes, brand, check }) {
  return `Saiu a versão ${to} do baseline-ui. Este projeto usa a ${from}.

**Olhe as telas antes de juntar:** uma versão nova pode mudar o visual. Se as verificações
deste PR estiverem paradas, aprove que elas rodem.

## Conferência da tela

${check.ok ? 'O `baseline-check` da versão nova passou.' : 'O `baseline-check` da versão nova **reprovou**. Corrija antes de juntar.'}

~~~~text
${cut(check.output.trim())}
~~~~
${brand ? `\n## Marca\n\n${brand.ok ? 'A marca foi gerada de novo com a versão nova.' : 'Não deu para gerar a marca de novo. Rode o comando no computador.'}\n\n~~~~text\n${cut(brand.output.trim())}\n~~~~\n` : ''}
## O que mudou

${cut(changes.replace(/^#/gm, '##').trim()) || `Veja o CHANGELOG.md do pacote.`}

---

Depois de juntar, rode \`npx baseline-init\` para ver se há ajuste nas regras ligadas.
Fechar este PR sem juntar recusa só a ${to}.
`
}
