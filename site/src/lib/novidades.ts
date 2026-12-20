import changelog from '../../../CHANGELOG.md?raw'

/**
 * As versões do `CHANGELOG.md`, lidas do próprio markdown: cada `## [x.y.z] — data — nome`
 * é uma versão, cada `###` uma seção e cada `- ` um item. Um item que continua na linha de
 * baixo vira uma linha só. Se o formato mudar, o build falha em vez de o site mostrar pela
 * metade.
 */
export interface Versao {
  numero: string
  /** `v0-13-1`: o começo das chaves desta versão no catálogo de textos */
  chave: string
  data: string
  nome: string
  secoes: { titulo: string; itens: string[] }[]
}

const linhas = changelog.replaceAll('\r\n', '\n').split('\n')

const todas: Versao[] = []
for (const [n, linha] of linhas.entries()) {
  const versao = todas.at(-1)
  const secao = versao?.secoes.at(-1)
  if (linha.startsWith('## ')) {
    const [numero = '', data = '', ...nome] = linha
      .slice(3)
      .split('—')
      .map((parte) => parte.trim())
    const limpo = numero.replace(/[[\]]/g, '')
    todas.push({
      numero: limpo,
      chave: `v${limpo.replaceAll('.', '-')}`,
      data,
      nome: nome.join(' — '),
      secoes: [],
    })
  } else if (!versao) {
    // o que vem antes da primeira versão é a apresentação do arquivo
  } else if (linha.startsWith('### ')) {
    versao.secoes.push({ titulo: linha.slice(4).trim(), itens: [] })
  } else if (linha.startsWith('- ') && secao) {
    secao.itens.push(linha.slice(2).trim())
  } else if (/^\s+\S/.test(linha) && secao && secao.itens.length > 0) {
    secao.itens[secao.itens.length - 1] += ` ${linha.trim()}`
  } else if (linha.trim()) {
    throw new Error(`CHANGELOG.md, linha ${n + 1}: formato que o site não sabe ler`)
  }
}

// o que ainda não foi publicado não tem data
export const versoes = todas.filter(({ data }) => data)
if (versoes.length === 0) throw new Error('CHANGELOG.md sem versões')

/** Nas seções, a chave sai do título: "Resultado mensurável" vira `resultado-mensuravel`. */
export const chaveDaSecao = (titulo: string) =>
  titulo
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

const REPOSITORIO = 'https://github.com/alehinjae/baseline-ui/blob/main/'

/**
 * O que o markdown fazia na hora de mostrar: o link relativo (`./docs/...`) aponta para
 * o arquivo no GitHub, e as aspas retas fora do código viram curvas.
 */
export const paraMostrar = (texto: string) =>
  texto
    .replaceAll('](./', `](${REPOSITORIO}`)
    .split(/(`[^`]+`)/)
    .map((parte) => (parte.startsWith('`') ? parte : parte.replace(/"([^"]*)"/g, '“$1”')))
    .join('')
