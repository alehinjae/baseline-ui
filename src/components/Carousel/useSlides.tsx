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

export function useSlides({ count, index, defaultIndex = 0, onIndexChange, single }: Options) {
  const viewport = useRef<HTMLDivElement>(null)
  const [own, setOwn] = useState(defaultIndex)
  const first = Math.max(0, Math.min(index ?? own, count - 1))
  const [shown, setShown] = useState(first)
  const last = single ? first : Math.max(first, Math.min(shown, count - 1))

  // o que a tela mostra ou já está indo mostrar; index diferente disto veio de fora
  const aim = useRef<number | null>(null)
  const travelling = useRef(false)
  const settle = useRef<ReturnType<typeof setTimeout>>(undefined)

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
  const scrollTo = useCallback(
    (target: number, behavior: ScrollBehavior) => {
      const now = measure(viewport.current, Boolean(single))
      if (now) viewport.current?.scrollTo?.({ left: now.left(target), behavior })
    },
    [single],
  )
  // quem saiu chega: medir no meio do caminho daria a posição antiga
  const arrive = () => {
    clearTimeout(settle.current)
    if (travelling.current) scrollTo(aim.current ?? 0, 'instant')
    travelling.current = false
    sync()
  }
  // os efeitos abaixo só rodam quando a causa muda, mas usam sempre a versão atual
  const latest = useRef(arrive)
  useEffect(() => {
    latest.current = arrive
  })
  // a rolagem acabou quando fica um instante sem dar notícia
  const waitToSettle = useCallback(() => {
    clearTimeout(settle.current)
    settle.current = setTimeout(() => latest.current(), 120)
  }, [])

  const goTo = (target: number) => {
    const limit = measure(viewport.current, Boolean(single))?.lastStart ?? count - 1
    const next = Math.max(0, Math.min(target, limit))
    travelling.current = true
    change(next)
    scrollTo(next, 'auto')
    waitToSettle()
  }

  // um passo desliza; um salto vai direto, sem passar por tudo no caminho
  useEffect(() => {
    const from = aim.current ?? 0
    if (first === from) return
    const step = aim.current !== null && Math.abs(first - from) === 1
    aim.current = first
    travelling.current = true
    scrollTo(first, step ? 'auto' : 'instant')
    waitToSettle()
  }, [first, scrollTo, waitToSettle])

  useEffect(() => {
    if (!viewport.current || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(() => latest.current())
    observer.observe(viewport.current)
    return () => {
      observer.disconnect()
      clearTimeout(settle.current)
    }
  }, [])

  // no caminho até o destino, as posições do meio não são escolha de ninguém
  const onScroll = () => {
    if (!travelling.current) sync()
    waitToSettle()
  }
  // dali em diante, quem manda na posição é a pessoa
  const release = () => {
    travelling.current = false
  }

  return {
    viewport,
    first,
    last,
    goTo,
    scrollProps: { onScroll, onPointerDown: release, onWheel: release },
  }
}

/** Quem já apareceu continua montado; quem está longe espera a vez. */
export function useSeen(from: number, to: number) {
  const [seen, setSeen] = useState<ReadonlySet<number>>(new Set())
  const missing = []
  for (let i = from; i <= to; i++) if (!seen.has(i)) missing.push(i)
  if (missing.length) setSeen(new Set([...seen, ...missing]))
  return (i: number) => seen.has(i) || (i >= from && i <= to)
}
