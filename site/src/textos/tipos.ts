/** O catálogo de textos do site: tudo que aparece na tela sai daqui, em português e inglês. */
export type Idioma = 'pt' | 'en'

export const idiomas = {
  pt: { html: 'pt-BR', nome: 'Português', raiz: '/' },
  en: { html: 'en', nome: 'English', raiz: '/en/' },
} as const

/** Para que o texto serve. É por aqui que se estuda o tom: todos os botões juntos, todos os títulos juntos. */
export const tipos = {
  titulo: 'Título',
  paragrafo: 'Parágrafo',
  descricao: 'Descrição',
  chamada: 'Chamada para ação',
  botao: 'Botão',
  link: 'Link',
  menu: 'Menu',
  aviso: 'Aviso',
  regra: 'Regra de uso',
  nome: 'Nome',
  rotulo: 'Rótulo para leitor de tela',
  buscadores: 'Texto para buscadores',
} as const
export type Tipo = keyof typeof tipos

/** Onde a pessoa encontra o texto, quando não é na própria tela. */
export const ondes = {
  tela: '',
  leitor: 'Não aparece na tela: o leitor de tela fala.',
  buscadores: 'Não aparece na página: vai para o Google e para links compartilhados.',
} as const

export interface Entrada {
  tipo: Tipo
  pt: string
  en: string
  /** a situação em que o texto aparece, quando não é sempre */
  cenario?: string
  onde?: keyof typeof ondes
  nota?: string
}

export interface Area {
  id: string
  /** posição na página Textos e no mapa do site: menor vem antes */
  ordem: number
  nome: string
  grupo: 'Estrutura' | 'Página' | 'Componentes'
  descricao: string
  /** a chave vira `area.chave`; a ordem é a de leitura */
  entradas: Record<string, Entrada>
}

/** O mesmo endereço no idioma pedido: `/fundamentos/` vira `/en/fundamentos/`. */
export const caminho = (idioma: Idioma, endereco: string) =>
  idioma === 'en' && endereco.startsWith('/') && !endereco.startsWith('/en/')
    ? `/en${endereco}`
    : endereco

/** O endereço desta página no outro idioma. */
export const noOutroIdioma = (endereco: string) =>
  endereco === '/en' || endereco.startsWith('/en/') ? endereco.slice(3) || '/' : `/en${endereco}`

export const preencher = (texto: string, valores: Record<string, string | number> = {}) =>
  texto.replace(/\{(\w+)\}/g, (_, nome: string) => String(valores[nome] ?? `{${nome}}`))

/** Pedaços de um texto com marcação curta: `código`, **forte** e [link](/endereço/). */
export type Pedaco =
  | { tipo: 'texto'; texto: string }
  | { tipo: 'codigo'; texto: string }
  | { tipo: 'forte'; texto: string }
  | { tipo: 'link'; texto: string; href: string }

export function pedacos(texto: string, idioma: Idioma): Pedaco[] {
  return texto
    .split(/(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/)
    .filter(Boolean)
    .map((p): Pedaco => {
      if (p.startsWith('`') && p.endsWith('`')) return { tipo: 'codigo', texto: p.slice(1, -1) }
      if (p.startsWith('**') && p.endsWith('**')) return { tipo: 'forte', texto: p.slice(2, -2) }
      const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(p)
      if (link) return { tipo: 'link', texto: link[1]!, href: caminho(idioma, link[2]!) }
      return { tipo: 'texto', texto: p }
    })
}

/** O texto sem a marcação, para contar palavras e mostrar no modo textos. */
export const semMarcacao = (texto: string) =>
  texto
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1')
    .replaceAll('`', '')
