import type { Area } from '../tipos'

export const rodape = {
  id: 'rodape',
  ordem: 90,
  nome: 'Rodapé',
  grupo: 'Estrutura',
  descricao: 'No fim de todas as páginas.',
  entradas: {
    versao: {
      tipo: 'paragrafo',
      pt: 'Versão {versao}. Feito com os próprios componentes.',
      en: 'Version {versao}. Built with its own components.',
    },
    github: { tipo: 'link', pt: 'Código no GitHub', en: 'Code on GitHub' },
  },
} satisfies Area
