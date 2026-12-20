// Cada experimento é uma entrada aqui, uma página em pages/laboratorio/<slug>.astro
// e uma pasta com o código em laboratorio/<slug>/ (ADR 0026).

export const estados = {
  testando: { texto: 'Testando', cor: 'orange' },
  aprovado: { texto: 'Aprovado', cor: 'green' },
  descartado: { texto: 'Descartado', cor: 'gray' },
} as const

export interface Experimento {
  slug: string
  nome: string
  resumo: string
  estado: keyof typeof estados
  /** dia em que começou */
  desde: string
}

/** Do mais novo para o mais antigo. */
export const experimentos: Experimento[] = [
  {
    slug: 'chat-liquido',
    nome: 'Chat líquido',
    resumo:
      'Mensagens seguidas da mesma pessoa viram uma massa só. A que você envia sai do campo como uma gota e se junta às outras.',
    estado: 'testando',
    desde: '2026-12-20',
  },
]
