import type { Area } from '../tipos'

export const curvaEntreFormas = {
  id: 'curva-entre-formas',
  ordem: 73,
  nome: 'Laboratório: curva entre formas',
  grupo: 'Página',
  descricao:
    'O teste da curva entre formas. Os nomes das curvas também aparecem nos controles do chat líquido.',
  entradas: {
    nome: { tipo: 'titulo', pt: 'Curva entre formas', en: 'Curve between shapes' },
    resumo: {
      tipo: 'descricao',
      pt: 'Três regras para o degrau que aparece quando uma forma é mais larga que a outra.',
      en: 'Three rules for the step that appears when one shape is wider than the other.',
    },
    'curva.desenho': { tipo: 'titulo', pt: 'Original', en: 'Original' },
    'curva.desenho.regra': {
      tipo: 'descricao',
      pt: 'A do desenho: 12 px para fora, 6 px para dentro.',
      en: 'The one from the drawing: 12 px outward, 6 px inward.',
    },
    'curva.igual': { tipo: 'titulo', pt: 'Igual', en: 'Same' },
    'curva.igual.regra': {
      tipo: 'descricao',
      pt: 'O mesmo arco para fora e para dentro.',
      en: 'The same arc outward and inward.',
    },
    'curva.continua': { tipo: 'titulo', pt: 'Contínua', en: 'Continuous' },
    'curva.continua.regra': {
      tipo: 'descricao',
      pt: 'A superfície se alisa, como água. Um degrau pequeno vira uma onda.',
      en: 'The surface smooths out, like water. A small step becomes a wave.',
    },
    'grupo-rotulo': { tipo: 'rotulo', onde: 'leitor', pt: 'Curva: {nome}', en: 'Curve: {nome}' },
    'degrau.1': {
      tipo: 'paragrafo',
      pt: 'Você vem hoje?',
      en: 'Are you coming today?',
      cenario: 'Mensagem de exemplo',
    },
    'degrau.2': {
      tipo: 'paragrafo',
      pt: 'Você vem hoje? :)',
      en: 'Are you coming today? :)',
      cenario: 'Mensagem de exemplo',
    },
    'degrau.3': {
      tipo: 'paragrafo',
      pt: 'Vem hoje?',
      en: 'Coming today?',
      cenario: 'Mensagem de exemplo',
    },
    'degrau.4': {
      tipo: 'paragrafo',
      pt: 'A gente te espera',
      en: 'We’ll wait for you',
      cenario: 'Mensagem de exemplo',
    },
    'degrau.5': {
      tipo: 'paragrafo',
      pt: 'Até já',
      en: 'See you soon',
      cenario: 'Mensagem de exemplo',
    },
    conclusao: {
      tipo: 'paragrafo',
      pt: 'A contínua foi a escolhida, e é a do componente [Chat](/componentes/chat/). Com as outras, a borda vira de uma vez, e um degrau pequeno parece um dente.',
      en: 'The continuous one was chosen, and it’s what the [Chat](/componentes/chat/) component uses. With the others, the edge turns all at once, and a small step looks like a notch.',
    },
  },
} satisfies Area
