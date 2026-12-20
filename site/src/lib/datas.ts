/** "2026-12-20" vira "20 de dezembro de 2026". */
export const porExtenso = (data: string) =>
  new Date(`${data}T12:00:00Z`).toLocaleDateString('pt-BR', { dateStyle: 'long', timeZone: 'UTC' })
