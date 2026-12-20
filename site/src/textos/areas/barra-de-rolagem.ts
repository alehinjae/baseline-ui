import type { Area } from '../tipos'

const pessoa = (nome: string) =>
  ({ tipo: 'nome', pt: nome, en: nome, cenario: 'Linha da lista' }) as const

export const barraDeRolagem = {
  id: 'barra-de-rolagem',
  ordem: 74,
  nome: 'Laboratório: barra de rolagem',
  grupo: 'Página',
  descricao: 'O teste da barra de rolagem: as três opções, os controles e o que falta.',
  entradas: {
    nome: { tipo: 'titulo', pt: 'Barra de rolagem', en: 'Scrollbar' },
    resumo: {
      tipo: 'descricao',
      pt: 'Três jeitos de mostrar a barra quando a lista passa da altura: a nativa, a com espaço reservado e a flutuante.',
      en: 'Three ways to show the bar when the list gets taller than its box: native, with reserved space, and floating.',
    },
    instrucao: {
      tipo: 'paragrafo',
      pt: 'Cada caixa cabe cinco linhas. Vá de cinco para seis e repare na hora, à direita: na nativa, ela pula para o lado quando a barra aparece, e a largura embaixo diminui. Na flutuante, a barra entra rápido, fica 1,5 segundo e sai devagar, só para avisar que agora dá para rolar.',
      en: 'Each box fits five rows. Go from five to six and watch the time on the right: in the native one, it jumps aside when the bar appears, and the width below shrinks. In the floating one, the bar comes in fast, stays 1.5 seconds, and leaves slowly, just to show you can scroll now.',
    },
    mais: { tipo: 'botao', pt: 'Mais uma linha', en: 'One more row' },
    menos: { tipo: 'botao', pt: 'Menos uma linha', en: 'One less row' },
    'linhas.uma': { tipo: 'aviso', pt: '{n} linha', en: '{n} row', cenario: 'Com uma linha.' },
    'linhas.varias': {
      tipo: 'aviso',
      pt: '{n} linhas',
      en: '{n} rows',
      cenario: 'Com mais de uma linha.',
    },
    'opcao.nativa': { tipo: 'titulo', pt: 'Nativa', en: 'Native' },
    'opcao.nativa.regra': {
      tipo: 'descricao',
      pt: 'Como o navegador faz hoje. No Windows, a barra ocupa espaço e empurra a lista quando aparece.',
      en: 'What the browser does today. On Windows, the bar takes up space and pushes the list when it appears.',
    },
    'opcao.reservada': { tipo: 'titulo', pt: 'Espaço reservado', en: 'Reserved space' },
    'opcao.reservada.regra': {
      tipo: 'descricao',
      pt: 'O lugar da barra fica guardado desde o começo, pintado com as cores do baseline. Nada pula, mas sobra uma faixa.',
      en: 'The bar’s space is kept from the start, painted in baseline colors. Nothing jumps, but a strip is left over.',
    },
    'opcao.flutuante': { tipo: 'titulo', pt: 'Flutuante', en: 'Floating' },
    'opcao.flutuante.regra': {
      tipo: 'descricao',
      pt: 'A rolagem é a do navegador, e a barra é do baseline: passa por cima, aparece por um instante quando a lista passa da altura, ao rolar ou com o mouse, e a borda esmaece onde há mais.',
      en: 'Scrolling is the browser’s, and the bar is baseline’s: it floats on top, shows for a moment when the list gets taller than its box, when you scroll or hover, and the edge fades where there’s more.',
    },
    'pessoa.1': pessoa('Ana'),
    'pessoa.2': pessoa('Bruno'),
    'pessoa.3': pessoa('Carla'),
    'pessoa.4': pessoa('Diego'),
    'pessoa.5': pessoa('Elisa'),
    'pessoa.6': pessoa('Fábio'),
    'pessoa.7': pessoa('Gabi'),
    'pessoa.8': pessoa('Hugo'),
    'pessoa.9': pessoa('Iara'),
    'pessoa.10': pessoa('João'),
    'pessoa.11': pessoa('Lia'),
    'pessoa.12': pessoa('Marcos'),
    largura: { tipo: 'aviso', pt: 'Largura da lista: {n} px', en: 'List width: {n} px' },
    'falta.escolher': {
      tipo: 'paragrafo',
      pt: 'A flutuante foi escolhida e virou o componente `ScrollArea`, com tokens próprios de largura e a duração `slower`. O chat já usa o componente.',
      en: 'The floating one was chosen and became the `ScrollArea` component, with its own width tokens and the `slower` duration. The chat already uses the component.',
    },
    'falta.alvo': {
      tipo: 'paragrafo',
      pt: 'Conferir se a barra flutuante é fácil de pegar com o mouse: ela tem 12 px de largura, e a WCAG pede 24 px quando não há outro jeito de rolar.',
      en: 'Check that the floating bar is easy to grab with the mouse: it’s 12 px wide, and WCAG asks for 24 px when there’s no other way to scroll.',
    },
    'falta.testar': {
      tipo: 'paragrafo',
      pt: 'Testar no Mac, no iPhone, no Safari e com leitor de tela.',
      en: 'Test on Mac, on iPhone, in Safari, and with a screen reader.',
    },
  },
} satisfies Area
