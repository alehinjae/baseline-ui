import { useCallback, useEffect, useRef, useState } from 'react'

// A conta que o Carousel e as miniaturas do ImageViewer dividem: quem rola é o
// navegador (ADR 0024), e daqui saem só a posição e o que já vale a pena montar.

interface Options {
  count: number
  index?: number
  defaultIndex?: number
  onIndexChange?: (index: number) => void
  /** um por vez: os vizinhos que aparecem durante o gesto não contam */
  single?: boolean
}

/** Sem medida (fora do navegador ou escondido) devolve null. */
function measure(viewport: HTMLElement | null, single: boolean) {
  const slides = [...(viewport?.children ?? [])] as HTMLElement[]
  if (!viewport?.clientWidth || !slides.length) return null
  const rtl = getComputedStyle(viewport).direction === 'rtl'
  const edge = (slide: HTMLElement) =>
    rtl ? -(slide.offsetLeft + slide.offsetWidth) : slide.offsetLeft
  const starts = slides.map((slide) => edge(slide) - edge(slides[0]))
  const scrolled = Math.abs(viewport.scrollLeft)
  const end = scrolled + viewport.clientWidth
  const max = viewport.scrollWidth - viewport.clientWidth

  const distance = starts.map((start) => Math.abs(start - scrolled))
  const nearest = distance.indexOf(Math.min(...distance))
  // 1px de folga: a tela com zoom devolve medidas quebradas
  const whole = slides.flatMap((slide, i) =>
    starts[i] >= scrolled - 1 && starts[i] + slide.offsetWidth <= end + 1 ? [i] : [],
  )
  const lastStart = starts.findIndex((start) => start >= max - 1)
  return {
    first: single ? nearest : (whole[0] ?? nearest),
    last: single ? nearest : (whole[whole.length - 1] ?? nearest),
    /** o último que consegue encostar no começo */
    lastStart: lastStart < 0 ? slides.length - 1 : lastStart,
    left: (i: number) => (rtl ? -starts[i] : starts[i]),
  }
}

/**
 * Troca os itens à vista sem atravessar a tela: um deslize do tamanho da janela dá
 * tontura. O item novo aparece por cima do antigo, parado no lugar (ADR 0025).
 */
function crossfade(viewport: HTMLElement, move: () => void) {
  const style = getComputedStyle(viewport)
  const time = style.getPropertyValue('--bl-duration-base').trim()
  const duration = parseFloat(time) * (time.endsWith('ms') ? 1 : 1000)
  // com menos movimento, o token é quase zero
  if (!viewport.animate || !(duration >= 1)) return move()

  const slides = [...viewport.children]
  slides.forEach((slide) => slide.getAnimations().forEach((running) => running.cancel()))
  const inView = () => {
    const area = viewport.getBoundingClientRect()
    return slides.filter((slide) => {
      const box = slide.getBoundingClientRect()
      return box.right > area.left + 1 && box.left < area.right - 1
    })
  }
  const leaving = inView()
  const from = viewport.scrollLeft
  move()
  const shift = viewport.scrollLeft - from
  if (!shift) return

  const entering = inView()
  const timing = {
    duration,
    easing: style.getPropertyValue('--bl-easing-standard').trim() || 'ease',
  }
  entering.forEach((slide) => slide.animate({ opacity: [0, 1] }, timing))
  // o antigo só some na segunda metade: assim o fundo não pisca entre os dois.
  // Fora do encaixe, senão o navegador voltaria para ele no fim.
  const still = { transform: `translateX(${shift}px)`, scrollSnapAlign: 'none' }
  leaving
    .filter((slide) => !entering.includes(slide))
    .forEach((slide) =>
      slide.animate(
        [
          { ...still, opacity: 1 },
          { ...still, opacity: 1 },
          { ...still, opacity: 0 },
        ],
        timing,
      ),
    )
}

export function useSlides({ count, index, defaultIndex = 0, onIndexChange, single }: Options) {
  const viewport = useRef<HTMLDivElement>(null)
  const [own, setOwn] = useState(defaultIndex)
  const first = Math.max(0, Math.min(index ?? own, count - 1))
  const [shown, setShown] = useState(first)
  const last = single ? first : Math.max(first, Math.min(shown, count - 1))

  // o que a tela mostra; index diferente disto veio de fora
  const aim = useRef<number | null>(null)

  const change = (next: number) => {
    aim.current = next
    if (next === first) return
    setOwn(next)
    onIndexChange?.(next)
  }
  const sync = () => {
    const now = measure(viewport.current, Boolean(single))
    if (!now) return
    setShown(now.last)
    change(now.first)
  }
  // o efeito do tamanho só roda uma vez, mas usa sempre a versão atual
  const latest = useRef(sync)
  useEffect(() => {
    latest.current = sync
  })

  const scrollTo = useCallback(
    (target: number, fade: boolean) => {
      const area = viewport.current
      const now = measure(area, Boolean(single))
      if (!area || !now) return
      const move = () => area.scrollTo?.({ left: now.left(target), behavior: 'instant' })
      if (fade) crossfade(area, move)
      else move()
    },
    [single],
  )
  const goTo = (target: number) => {
    const limit = measure(viewport.current, Boolean(single))?.lastStart ?? count - 1
    const next = Math.max(0, Math.min(target, limit))
    change(next)
    scrollTo(next, true)
  }

  // ao montar, o item pedido já está no lugar
  useEffect(() => {
    if (first === (aim.current ?? 0)) return
    const mounted = aim.current !== null
    aim.current = first
    scrollTo(first, mounted)
  }, [first, scrollTo])

  useEffect(() => {
    if (!viewport.current || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(() => latest.current())
    observer.observe(viewport.current)
    return () => observer.disconnect()
  }, [])

  return { viewport, first, last, goTo, scrollProps: { onScroll: sync } }
}

/** Quem já apareceu continua montado; quem está longe espera a vez. */
export function useSeen(from: number, to: number) {
  const [seen, setSeen] = useState<ReadonlySet<number>>(new Set())
  const missing = []
  for (let i = from; i <= to; i++) if (!seen.has(i)) missing.push(i)
  if (missing.length) setSeen(new Set([...seen, ...missing]))
  return (i: number) => seen.has(i) || (i >= from && i <= to)
}
