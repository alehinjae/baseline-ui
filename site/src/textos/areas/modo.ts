import type { Area } from '../tipos'

export const modo = {
  id: 'modo',
  ordem: 95,
  nome: 'Modo textos',
  grupo: 'Estrutura',
  descricao: 'Ligado na página Textos, marca os textos de todas as páginas.',
  entradas: {
    ligado: {
      tipo: 'aviso',
      pt: 'Modo textos ligado',
      en: 'Copy mode on',
      cenario: 'Com o modo textos ligado.',
    },
    desligar: {
      tipo: 'botao',
      pt: 'Desligar',
      en: 'Turn off',
      cenario: 'Com o modo textos ligado.',
    },
  },
} satisfies Area
