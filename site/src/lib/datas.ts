import type { Idioma } from '../textos/tipos'

/** "2026-12-20" vira "20 de dezembro de 2026", ou "December 20, 2026" em inglês. */
export const porExtenso = (data: string, idioma: Idioma = 'pt') =>
  new Date(`${data}T12:00:00Z`).toLocaleDateString(idioma === 'en' ? 'en-US' : 'pt-BR', {
    dateStyle: 'long',
    timeZone: 'UTC',
  })
