import type { Curva } from './liquido'

/** As frases do desenho original: chaves do catálogo de textos (área chat-liquido). */
export const DESENHO = [
  'chat-liquido.desenho.1',
  'chat-liquido.desenho.2',
  'chat-liquido.desenho.3',
]

import { useEffect, useState } from 'react'

/** Os cantos do design system que servem a uma superfície como o balão: `full` é de pílula. */
export const CANTOS = ['sm', 'md', 'lg'] as const
export type Canto = (typeof CANTOS)[number]

/** Os valores da marca Padrão, até a página ler os da marca em uso. */
const PADRAO: Record<Canto, number> = { sm: 6, md: 10, lg: 16 }

/**
 * Os cantos em px, lidos dos tokens da marca em uso. O desenho do balão é feito
 * em SVG e precisa do número; trocar de marca troca os cantos na hora.
 */
export function useRaios(): Record<Canto, number> {
  const [raios, setRaios] = useState(PADRAO)
  useEffect(() => {
    const raiz = document.documentElement
    const ler = () => {
      const estilo = getComputedStyle(raiz)
      setRaios(
        Object.fromEntries(
          CANTOS.map((c) => [c, parseFloat(estilo.getPropertyValue(`--bl-radius-${c}`)) || 0]),
        ) as Record<Canto, number>,
      )
    }
    ler()
    const observar = new MutationObserver(ler)
    observar.observe(raiz, {
      attributes: true,
      attributeFilter: ['data-bl-brand', 'data-bl-theme'],
    })
    return () => observar.disconnect()
  }, [])
  return raios
}

/** O nome de cada curva é `<chave>`, e a regra, `<chave>.regra` (área curva-entre-formas). */
export const CURVAS: { valor: Curva; chave: string }[] = [
  { valor: 'desenho', chave: 'curva-entre-formas.curva.desenho' },
  { valor: 'igual', chave: 'curva-entre-formas.curva.igual' },
  { valor: 'continua', chave: 'curva-entre-formas.curva.continua' },
]
