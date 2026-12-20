import type { Area } from '../tipos'

export const topo = {
  id: 'topo',
  ordem: 1,
  nome: 'Cabeçalho',
  grupo: 'Estrutura',
  descricao: 'No alto de todas as páginas.',
  entradas: {
    pular: {
      tipo: 'link',
      pt: 'Pular para o conteúdo',
      en: 'Skip to content',
      cenario: 'Só aparece ao chegar pelo Tab.',
    },
    nome: { tipo: 'nome', pt: 'baseline-ui', en: 'baseline-ui' },
    'menu-rotulo': { tipo: 'rotulo', onde: 'leitor', pt: 'Principal', en: 'Main' },
    'menu.componentes': { tipo: 'menu', pt: 'Componentes', en: 'Components' },
    'menu.fundamentos': { tipo: 'menu', pt: 'Fundamentos', en: 'Foundations' },
    'menu.ia': { tipo: 'menu', pt: 'IA', en: 'AI' },
    'menu.qualidade': { tipo: 'menu', pt: 'Qualidade', en: 'Quality' },
    'menu.novidades': { tipo: 'menu', pt: 'Novidades', en: 'What’s new' },
    'menu.laboratorio': { tipo: 'menu', pt: 'Laboratório', en: 'Lab' },
    'menu.textos': { tipo: 'menu', pt: 'Textos', en: 'Copy' },
    'menu.visao': { tipo: 'menu', pt: 'Visão', en: 'Vision' },
    idioma: {
      tipo: 'link',
      pt: 'English',
      en: 'Português',
      cenario: 'Aparece com o mouse no cabeçalho, pelo Tab ou, no celular, sempre.',
      nota: 'Escrito no idioma para onde leva, para quem não lê o idioma da página.',
    },
    'marca.feira': {
      tipo: 'botao',
      pt: 'Marca Feira',
      en: 'Feira brand',
      cenario: 'Com a marca Padrão.',
    },
    'marca.padrao': {
      tipo: 'botao',
      pt: 'Marca Padrão',
      en: 'Default brand',
      cenario: 'Com a marca Feira.',
    },
    'tema.escuro': {
      tipo: 'botao',
      pt: 'Tema escuro',
      en: 'Dark theme',
      cenario: 'Com o tema claro.',
    },
    'tema.claro': {
      tipo: 'botao',
      pt: 'Tema claro',
      en: 'Light theme',
      cenario: 'Com o tema escuro.',
    },
  },
} satisfies Area
