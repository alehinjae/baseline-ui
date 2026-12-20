import type { Area } from '../tipos'

export const codigo = {
  id: 'codigo',
  ordem: 88,
  nome: 'Código',
  grupo: 'Estrutura',
  descricao: 'Os blocos de código e o botão de copiar, nos exemplos e nas páginas.',
  entradas: {
    codigo: {
      tipo: 'botao',
      pt: 'Código',
      en: 'Code',
      cenario: 'Abre o código de cada exemplo.',
    },
    copiar: { tipo: 'botao', pt: 'Copiar', en: 'Copy' },
    'copiar-codigo': {
      tipo: 'rotulo',
      onde: 'leitor',
      pt: 'Copiar código: {titulo}',
      en: 'Copy code: {titulo}',
      cenario: 'No botão de copiar de cada exemplo.',
    },
    'copiar-o-que': {
      tipo: 'rotulo',
      onde: 'leitor',
      pt: 'Copiar {oQue}',
      en: 'Copy {oQue}',
      cenario: 'No botão de copiar de um bloco de código fora dos exemplos.',
    },
    copiado: {
      tipo: 'aviso',
      pt: 'Copiado',
      en: 'Copied',
      cenario: 'Por 2 segundos, depois de copiar.',
    },
    'nao-copiou': {
      tipo: 'aviso',
      pt: 'Não copiou',
      en: 'Didn’t copy',
      cenario: 'Quando o navegador não deixa copiar.',
    },
  },
} satisfies Area
