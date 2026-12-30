import type { Area } from '../tipos'

export const laboratorio = {
  id: 'laboratorio',
  ordem: 70,
  nome: 'Laboratório',
  grupo: 'Página',
  descricao:
    'A visão geral, as páginas das categorias e o que se repete em todo teste: o menu do lado, a situação e a data.',
  entradas: {
    titulo: { tipo: 'titulo', pt: 'Laboratório', en: 'Lab' },
    buscadores: {
      tipo: 'buscadores',
      onde: 'buscadores',
      pt: 'Ideias em teste, antes de virarem componentes do baseline-ui.',
      en: 'Ideas being tested, before they become baseline-ui components.',
    },
    resumo: {
      tipo: 'paragrafo',
      pt: 'Ideias em teste, para ver e usar antes de decidir. Nada daqui vai para os produtos: só o que for aprovado vira componente.',
      en: 'Ideas being tested, to see and use before deciding. Nothing here goes into products: only what’s approved becomes a component.',
    },
    'menu-rotulo': { tipo: 'rotulo', onde: 'leitor', pt: 'Laboratório', en: 'Lab' },
    'menu-rotulo-celular': {
      tipo: 'rotulo',
      onde: 'leitor',
      pt: 'Laboratório, no celular',
      en: 'Lab, on mobile',
    },
    'menu-abrir': {
      tipo: 'botao',
      pt: 'Categorias e testes',
      en: 'Categories and tests',
      cenario: 'Só no celular, no lugar do menu do lado.',
    },
    'visao-geral': { tipo: 'menu', pt: 'Visão geral', en: 'Overview' },
    'categoria.conversa': { tipo: 'titulo', pt: 'Conversa', en: 'Conversation' },
    'categoria.conversa.resumo': {
      tipo: 'descricao',
      pt: 'Mensagens, campo de texto e o que acontece entre eles.',
      en: 'Messages, the text field, and what happens between them.',
    },
    'categoria.efeitos': { tipo: 'titulo', pt: 'Efeitos', en: 'Effects' },
    'categoria.efeitos.resumo': {
      tipo: 'descricao',
      pt: 'Como as formas se juntam, se esticam e se transformam.',
      en: 'How shapes join, stretch, and change.',
    },
    'categoria.estrutura': { tipo: 'titulo', pt: 'Estrutura', en: 'Structure' },
    'categoria.estrutura.resumo': {
      tipo: 'descricao',
      pt: 'O que organiza a tela: áreas que rolam, divisões e espaços.',
      en: 'What organizes the screen: scrolling areas, dividers, and spacing.',
    },
    'estado.testando': { tipo: 'aviso', pt: 'Testando', en: 'Testing' },
    'estado.aprovado': { tipo: 'aviso', pt: 'Aprovado', en: 'Approved' },
    'estado.descartado': { tipo: 'aviso', pt: 'Descartado', en: 'Dropped' },
    desde: {
      tipo: 'descricao',
      pt: 'Desde {data}',
      en: 'Since {data}',
      nota: 'A data entra por extenso, no idioma da página.',
    },
    'como-sai': {
      tipo: 'titulo',
      pt: 'Como uma ideia sai daqui',
      en: 'How an idea leaves the lab',
    },
    'como-sai.testando': {
      tipo: 'regra',
      pt: '**Testando:** dá para usar, e pode mudar a qualquer momento.',
      en: '**Testing:** you can use it, and it may change at any time.',
    },
    'como-sai.aprovado': {
      tipo: 'regra',
      pt: '**Aprovado:** vai virar componente, com regras de uso, exemplos e testes.',
      en: '**Approved:** it will become a component, with usage rules, examples, and tests.',
    },
    'como-sai.descartado': {
      tipo: 'regra',
      pt: '**Descartado:** não seguiu. A página fica, com o motivo.',
      en: '**Dropped:** it didn’t go ahead. The page stays, with the reason.',
    },
    voltar: {
      tipo: 'link',
      pt: 'Laboratório',
      en: 'Lab',
      cenario: 'No alto da página de cada categoria.',
    },
    'decidido-titulo': {
      tipo: 'titulo',
      pt: 'O que foi decidido',
      en: 'What was decided',
      cenario: 'Na página de um teste aprovado.',
    },
    'falta-titulo': {
      tipo: 'titulo',
      pt: 'O que falta para virar componente',
      en: 'What’s left before it becomes a component',
      cenario: 'Na página de um teste, quando há uma lista do que falta.',
    },
  },
} satisfies Area
