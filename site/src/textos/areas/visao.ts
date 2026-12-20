import type { Area } from '../tipos'

export const visao = {
  id: 'visao',
  ordem: 84,
  nome: 'Visão',
  grupo: 'Página',
  descricao:
    'Para onde o baseline-ui vai: as seis camadas, o papel da IA e o acordo de todo efeito.',
  entradas: {
    aba: { tipo: 'titulo', onde: 'buscadores', pt: 'Visão', en: 'Vision' },
    buscadores: {
      tipo: 'buscadores',
      onde: 'buscadores',
      pt: 'Sólido no que importa, livre no resto: as camadas do baseline-ui, o papel da IA e para onde ele vai.',
      en: 'Solid where it matters, free everywhere else: the layers of baseline-ui, the role of AI and where it’s going.',
    },
    titulo: {
      tipo: 'titulo',
      pt: 'Sólido no que importa, livre no resto.',
      en: 'Solid where it matters, free everywhere else.',
      nota: 'A linha quebra depois da vírgula.',
    },
    abertura: {
      tipo: 'paragrafo',
      pt: 'O que um componente é e como ele funciona fica fixo. A aparência pode mudar à vontade: de uma marca para outra, de um ano para outro, e um dia pelas mãos de uma IA.',
      en: 'What a component is and how it works stays fixed. The look can change freely: from one brand to another, from one year to the next, and one day at the hands of an AI.',
    },
    'camadas.titulo': {
      tipo: 'titulo',
      pt: 'Seis camadas, dois planos',
      en: 'Six layers, two planes',
    },
    'camadas.texto': {
      tipo: 'paragrafo',
      pt: 'Um botão continua sendo um botão em qualquer marca: recebe foco, responde ao teclado e diz o próprio nome. Isso é sólido. Cor, forma e movimento são líquidos. Quando os dois entram em conflito, o sólido vence: um botão nunca pode parecer pronto para o clique sem estar.',
      en: 'A button is still a button in any brand: it takes focus, responds to the keyboard and says its own name. That’s solid. Color, shape and motion are liquid. When the two clash, solid wins: a button can never look ready to click when it isn’t.',
    },
    'liquido.nome': { tipo: 'titulo', pt: 'Líquido', en: 'Liquid' },
    'liquido.resumo': { tipo: 'descricao', pt: 'Cada marca decide.', en: 'Each brand decides.' },
    'efeitos.nome': { tipo: 'titulo', pt: 'Efeitos', en: 'Effects' },
    'efeitos.o-que': {
      tipo: 'descricao',
      pt: 'Onda, distorção, brilho.',
      en: 'Ripple, distortion, glow.',
    },
    'efeitos.hoje': {
      tipo: 'descricao',
      pt: 'Serão opcionais e só carregam quando usados.',
      en: 'They’ll be optional and only load when used.',
    },
    'material.nome': { tipo: 'titulo', pt: 'Material', en: 'Material' },
    'material.o-que': {
      tipo: 'descricao',
      pt: 'Opaco, vidro, fluido.',
      en: 'Opaque, glass, fluid.',
    },
    'material.hoje': {
      tipo: 'descricao',
      pt: 'Toda superfície ainda é opaca.',
      en: 'Every surface is still opaque.',
    },
    'movimento.nome': { tipo: 'titulo', pt: 'Movimento', en: 'Motion' },
    'movimento.o-que': {
      tipo: 'descricao',
      pt: 'Duração, curva, mola.',
      en: 'Duration, easing, spring.',
    },
    'movimento.hoje': {
      tipo: 'descricao',
      pt: 'Duração e curva são tokens, e cada marca escolhe as suas. Mola ainda não existe.',
      en: 'Duration and easing are tokens, and each brand picks its own. Spring doesn’t exist yet.',
    },
    'tokens.nome': { tipo: 'titulo', pt: 'Tokens', en: 'Tokens' },
    'tokens.o-que': {
      tipo: 'descricao',
      pt: 'Cor, espaço, letra, canto, sombra.',
      en: 'Color, spacing, type, corner, shadow.',
    },
    'tokens.hoje': {
      tipo: 'descricao',
      pt: 'Cada produto tem o próprio arquivo de marca, em claro e escuro.',
      en: 'Each product has its own brand file, in light and dark.',
    },
    'solido.nome': { tipo: 'titulo', pt: 'Sólido', en: 'Solid' },
    'solido.resumo': {
      tipo: 'descricao',
      pt: 'Igual em toda marca.',
      en: 'The same in every brand.',
    },
    'estado.nome': { tipo: 'titulo', pt: 'Estado', en: 'State' },
    'estado.o-que': {
      tipo: 'descricao',
      pt: 'Aberto, marcado, desativado.',
      en: 'Open, checked, disabled.',
    },
    'estado.hoje': {
      tipo: 'descricao',
      pt: 'O componente avisa, e as camadas de cima reagem.',
      en: 'The component signals it, and the layers above react.',
    },
    'comportamento.nome': { tipo: 'titulo', pt: 'Comportamento', en: 'Behavior' },
    'comportamento.o-que': {
      tipo: 'descricao',
      pt: 'Teclado, foco, leitor de tela.',
      en: 'Keyboard, focus, screen reader.',
    },
    'comportamento.hoje': {
      tipo: 'descricao',
      pt: '{n} componentes usam o Base UI; os outros, HTML comum.',
      en: '{n} components use Base UI; the rest, plain HTML.',
    },
    'situacao.pronta': { tipo: 'nome', pt: 'Pronta', en: 'Ready', cenario: 'Situação da camada' },
    'situacao.parcial': {
      tipo: 'nome',
      pt: 'Parcial',
      en: 'Partial',
      cenario: 'Situação da camada',
    },
    'situacao.ideia': { tipo: 'nome', pt: 'Ideia', en: 'Idea', cenario: 'Situação da camada' },
    'ia.titulo': {
      tipo: 'titulo',
      pt: 'A IA propõe, o contrato decide',
      en: 'AI proposes, the contract decides',
    },
    'ia.risco': {
      tipo: 'paragrafo',
      pt: 'Uma IA pode criar a aparência de uma tela em segundos. Ela também pode apagar o contraste, esconder o foco ou inventar um componente. Por isso, o que importa está escrito de um jeito que uma máquina consegue ler e conferir.',
      en: 'An AI can create the look of a screen in seconds. It can also wipe out contrast, hide focus or make up a component. That’s why what matters is written in a way a machine can read and check.',
    },
    'ia.hoje': {
      tipo: 'paragrafo',
      pt: '**Hoje,** uma IA já consulta os componentes, os tokens e as regras pelo servidor MCP, e o build reprova cores sem contraste. **O próximo passo** é ela variar o visual de um componente, com um validador que só deixa passar o que respeita o contrato.',
      en: '**Today,** an AI already looks up the components, tokens and rules through the MCP server, and the build rejects colors without enough contrast. **The next step** is for it to vary a component’s look, with a validator that only lets through what respects the contract.',
    },
    'acordo.titulo': {
      tipo: 'titulo',
      pt: 'O acordo de todo efeito',
      en: 'The deal every effect makes',
    },
    'acordo.texto': {
      tipo: 'paragrafo',
      pt: 'O botão não conhece a onda que passa por ele. Ele só avisa que foi pressionado, e o efeito desenha. Para entrar aqui, todo efeito terá de cumprir seis pontos:',
      en: 'The button doesn’t know about the ripple that passes through it. It only signals that it was pressed, and the effect draws. To get in here, every effect will have to meet six points:',
    },
    'acordo.foco': {
      tipo: 'regra',
      pt: 'Não altera foco, clique nem leitura de tela.',
      en: 'It doesn’t change focus, clicks or screen reading.',
    },
    'acordo.legivel': {
      tipo: 'regra',
      pt: 'Mantém o texto legível no pior momento da animação.',
      en: 'It keeps text readable at the worst moment of the animation.',
    },
    'acordo.movimento': {
      tipo: 'regra',
      pt: 'Respeita quem pede menos movimento.',
      en: 'It respects people who ask for less motion.',
    },
    'acordo.simples': {
      tipo: 'regra',
      pt: 'Tem uma versão simples para navegadores sem suporte.',
      en: 'It has a simple version for browsers without support.',
    },
    'acordo.peso': {
      tipo: 'regra',
      pt: 'Tem limite de peso e só carrega quando usado.',
      en: 'It has a size limit and only loads when used.',
    },
    'acordo.falha': {
      tipo: 'regra',
      pt: 'Se falhar, o componente continua funcionando.',
      en: 'If it fails, the component keeps working.',
    },
    'durar.titulo': { tipo: 'titulo', pt: 'Feito para durar', en: 'Built to last' },
    'durar.contrato': {
      tipo: 'paragrafo',
      pt: 'Bibliotecas passam, e os padrões da web ficam. O que torna este projeto duradouro não é ser dono de cada linha, é ser dono do contrato.',
      en: 'Libraries come and go, and web standards stay. What makes this project last isn’t owning every line, it’s owning the contract.',
    },
    'durar.motor': {
      tipo: 'paragrafo',
      pt: '**Hoje,** o comportamento de {n} dos {total} componentes se apoia no Base UI, mantido por uma equipe dedicada. **A direção** é fazer dele um motor substituível: testes próprios definem como cada peça deve se comportar, e uma base nossa pode entrar, uma peça por vez, quando passar nos mesmos testes.',
      en: '**Today,** the behavior of {n} of the {total} components relies on Base UI, maintained by a dedicated team. **The direction** is to make it a replaceable engine: our own tests define how each piece should behave, and a base of our own can come in, one piece at a time, once it passes the same tests.',
    },
  },
} satisfies Area
