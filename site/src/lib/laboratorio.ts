// Um teste novo é uma entrada em `experimentos`, uma área de textos em
// textos/areas/<slug>.ts, uma página em pages/laboratorio/<categoria>/<slug>.astro (e o
// espelho em pages/en/), e o código em laboratorio/ (ADR 0026).
// A navegação, a página da categoria e os testes automáticos saem daqui.
//
// Os nomes e resumos vêm do catálogo de textos. Os campos `nome`, `resumo` e `texto`
// guardam o português, para as listas que só leem português (testes, mapa do site);
// as páginas usam as chaves, para mostrar o idioma delas.
import { barraDeRolagem } from '../textos/areas/barra-de-rolagem'
import { cantoDasMensagens } from '../textos/areas/canto-das-mensagens'
import { chatLiquido } from '../textos/areas/chat-liquido'
import { curvaEntreFormas } from '../textos/areas/curva-entre-formas'
import { laboratorio } from '../textos/areas/laboratorio'

const lab = laboratorio.entradas

export const estados = {
  testando: {
    chave: 'laboratorio.estado.testando',
    texto: lab['estado.testando'].pt,
    cor: 'orange',
  },
  aprovado: {
    chave: 'laboratorio.estado.aprovado',
    texto: lab['estado.aprovado'].pt,
    cor: 'green',
  },
  descartado: {
    chave: 'laboratorio.estado.descartado',
    texto: lab['estado.descartado'].pt,
    cor: 'gray',
  },
} as const

export const categorias = [
  {
    id: 'conversa',
    chave: 'laboratorio.categoria.conversa',
    nome: lab['categoria.conversa'].pt,
    resumo: lab['categoria.conversa.resumo'].pt,
  },
  {
    id: 'efeitos',
    chave: 'laboratorio.categoria.efeitos',
    nome: lab['categoria.efeitos'].pt,
    resumo: lab['categoria.efeitos.resumo'].pt,
  },
  {
    id: 'estrutura',
    chave: 'laboratorio.categoria.estrutura',
    nome: lab['categoria.estrutura'].pt,
    resumo: lab['categoria.estrutura.resumo'].pt,
  },
] as const

export type Categoria = (typeof categorias)[number]

export interface Experimento {
  /** é também o id da área de textos dele: o nome é `<slug>.nome`, e o resumo, `<slug>.resumo` */
  slug: string
  categoria: Categoria['id']
  nome: string
  resumo: string
  estado: keyof typeof estados
  /** dia em que começou */
  desde: string
}

/** O slug, o nome e o resumo, da área de textos do teste. */
const daArea = (area: {
  id: string
  entradas: { nome: { pt: string }; resumo: { pt: string } }
}) => ({
  slug: area.id,
  nome: area.entradas.nome.pt,
  resumo: area.entradas.resumo.pt,
})

/** Em cada categoria, do mais novo para o mais antigo. */
export const experimentos: Experimento[] = [
  { ...daArea(chatLiquido), categoria: 'conversa', estado: 'testando', desde: '2026-12-20' },
  { ...daArea(cantoDasMensagens), categoria: 'conversa', estado: 'testando', desde: '2026-12-20' },
  { ...daArea(curvaEntreFormas), categoria: 'efeitos', estado: 'testando', desde: '2026-12-20' },
  { ...daArea(barraDeRolagem), categoria: 'estrutura', estado: 'aprovado', desde: '2026-12-20' },
]

export const daCategoria = (id: Categoria['id']) => experimentos.filter((e) => e.categoria === id)

export const enderecoDaCategoria = (id: Categoria['id']) => `/laboratorio/${id}/`

export const enderecoDoTeste = ({ categoria, slug }: Experimento) =>
  `${enderecoDaCategoria(categoria)}${slug}/`
