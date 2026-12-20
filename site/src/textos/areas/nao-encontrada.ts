import type { Area } from '../tipos'

export const naoEncontrada = {
  id: 'nao-encontrada',
  ordem: 85,
  nome: 'Página não encontrada',
  grupo: 'Página',
  descricao: 'O que aparece quando o endereço não existe.',
  entradas: {
    aba: { tipo: 'titulo', onde: 'buscadores', pt: 'Página não encontrada', en: 'Page not found' },
    buscadores: {
      tipo: 'buscadores',
      onde: 'buscadores',
      pt: 'Este endereço não existe no site do baseline-ui.',
      en: 'This address doesn’t exist on the baseline-ui site.',
    },
    titulo: { tipo: 'titulo', pt: 'Esta página não existe.', en: 'This page doesn’t exist.' },
    motivo: {
      tipo: 'paragrafo',
      pt: 'O componente pode ter mudado de nome.',
      en: 'The component may have been renamed.',
    },
    'ver-todos': { tipo: 'chamada', pt: 'Ver todos', en: 'See them all' },
  },
} satisfies Area
