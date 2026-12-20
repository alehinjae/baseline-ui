import manifest from '../../../baseline.manifest.json'
import { categorias, enderecoDaCategoria, enderecoDoTeste, experimentos } from './laboratorio'

/** As páginas do site em português, com um nome para mostrar. As telas em quadro ficam de fora: não têm topo nem rodapé. */
export const paginasDoSite: { endereco: string; nome: string }[] = [
  { endereco: '/', nome: 'Início' },
  { endereco: '/fundamentos/', nome: 'Fundamentos' },
  { endereco: '/ia/', nome: 'IA' },
  { endereco: '/qualidade/', nome: 'Qualidade' },
  { endereco: '/novidades/', nome: 'Novidades' },
  { endereco: '/laboratorio/', nome: 'Laboratório' },
  ...categorias.map(({ id, nome }) => ({ endereco: enderecoDaCategoria(id), nome })),
  ...experimentos.map((e) => ({ endereco: enderecoDoTeste(e), nome: e.nome })),
  { endereco: '/textos/', nome: 'Textos' },
  { endereco: '/visao/', nome: 'Visão' },
  ...Object.keys(manifest.components).map((nome) => ({
    endereco: `/componentes/${nome.toLowerCase()}/`,
    nome,
  })),
]
