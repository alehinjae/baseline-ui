import type { Area } from '../tipos'

export const inicio = {
  id: 'inicio',
  ordem: 20,
  nome: 'Início',
  grupo: 'Página',
  descricao: 'A primeira página: o que é o baseline-ui e a galeria dos componentes.',
  entradas: {
    buscadores: {
      tipo: 'buscadores',
      onde: 'buscadores',
      pt: 'Design system em React com acessibilidade verificada no build. Veja todos os componentes ao vivo.',
      en: 'A React design system with accessibility checked at build time. See every component live.',
    },
    titulo: {
      tipo: 'titulo',
      pt: 'Acessibilidade não é revisada, é compilada.',
      en: 'Accessibility isn’t reviewed. It’s compiled.',
    },
    abertura: {
      tipo: 'paragrafo',
      pt: 'O baseline-ui é um design system em React com {n} componentes. Se o contraste das cores quebra ou um componente foge do próprio contrato, o build falha.',
      en: 'baseline-ui is a React design system with {n} components. If a color loses contrast or a component breaks its own contract, the build fails.',
    },
    'ver-componentes': { tipo: 'chamada', pt: 'Ver os componentes', en: 'See the components' },
    'ler-visao': { tipo: 'chamada', pt: 'Ler a visão', en: 'Read the vision' },
    'galeria-titulo': { tipo: 'titulo', pt: 'Componentes', en: 'Components' },
  },
} satisfies Area
