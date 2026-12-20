import type { Area } from '../tipos'

export const cantoDasMensagens = {
  id: 'canto-das-mensagens',
  ordem: 72,
  nome: 'Laboratório: canto das mensagens',
  grupo: 'Página',
  descricao:
    'O teste do canto das mensagens. As mensagens são as do desenho original, que ficam no chat líquido.',
  entradas: {
    nome: { tipo: 'titulo', pt: 'Canto das mensagens', en: 'Message corners' },
    resumo: {
      tipo: 'descricao',
      pt: 'Uma, duas e três mensagens paradas, com os cantos do sistema: sm, md e lg, no valor da marca em uso.',
      en: 'One, two, and three still messages, with the system’s corners: sm, md, and lg, at the current brand’s value.',
    },
    'grupo-rotulo': {
      tipo: 'rotulo',
      onde: 'leitor',
      pt: '{n} de 3, canto {canto} de {px} px',
      en: '{n} of 3, {canto} corner of {px} px',
    },
  },
} satisfies Area
