import type { Area } from '../tipos'

export const ficha = {
  id: 'ficha',
  ordem: 25,
  nome: 'Página de componente',
  grupo: 'Página',
  descricao:
    'O texto fixo da página de cada componente: a lista ao lado, os títulos das seções e os rótulos. O resto vem do manifest.',
  entradas: {
    'nav-rotulo': { tipo: 'rotulo', onde: 'leitor', pt: 'Componentes', en: 'Components' },
    todos: {
      tipo: 'botao',
      pt: 'Todos os componentes',
      en: 'All components',
      cenario: 'No celular, no lugar da lista ao lado.',
    },
    'nav-rotulo-celular': {
      tipo: 'rotulo',
      onde: 'leitor',
      pt: 'Componentes, no celular',
      en: 'Components, on mobile',
    },
    exemplos: { tipo: 'titulo', pt: 'Exemplos', en: 'Examples' },
    opcoes: { tipo: 'titulo', pt: 'Opções', en: 'Options' },
    em: {
      tipo: 'descricao',
      pt: 'em {parte}',
      en: 'on {parte}',
      cenario: 'Quando a opção fica numa parte do componente, e não na raiz.',
    },
    padrao: { tipo: 'nome', pt: 'padrão', en: 'default' },
    'amostra-tamanho': {
      tipo: 'rotulo',
      onde: 'leitor',
      pt: 'Tamanho {valor}',
      en: 'Size {valor}',
      cenario: 'Na amostra de cada tamanho do Spinner.',
    },
    'quando-usar': { tipo: 'titulo', pt: 'Quando usar', en: 'When to use' },
    'prefira-outro': {
      tipo: 'titulo',
      pt: 'Prefira outro caminho quando',
      en: 'Choose another path when',
    },
    regras: { tipo: 'titulo', pt: 'Regras', en: 'Rules' },
    obrigatorio: { tipo: 'titulo', pt: 'Obrigatório', en: 'Required' },
    recomendado: { tipo: 'titulo', pt: 'Recomendado', en: 'Recommended' },
    teclado: { tipo: 'titulo', pt: 'Teclado', en: 'Keyboard' },
    'por-dentro': { tipo: 'titulo', pt: 'Por dentro', en: 'Under the hood' },
    comportamento: { tipo: 'nome', pt: 'Comportamento', en: 'Behavior' },
    proprio: {
      tipo: 'descricao',
      pt: 'Próprio, sem biblioteca externa.',
      en: 'Its own, with no external library.',
      cenario: 'Quando o componente não usa biblioteca de comportamento.',
    },
    partes: { tipo: 'nome', pt: 'Partes', en: 'Parts' },
    estados: { tipo: 'nome', pt: 'Estados', en: 'States' },
    tokens: { tipo: 'nome', pt: 'Tokens', en: 'Tokens' },
  },
} satisfies Area
