import { memo, useCallback, useEffect, useLayoutEffect, useRef, type RefObject } from 'react'
import { useBuiltInTexts } from '../LocaleProvider/LocaleProvider'
import { splitLinks } from './links'
import { clamp, outline, type Body, type RowCache } from './liquid'
import { animate, atRest, prefersReducedMotion, settle, spring, step, type Spring } from './spring'
import type { Item } from './view'

interface Bubble {
  width: number
  height: number
  top: number
  /** distância até o lugar final */
  x: Spring
  y: Spring
  w: Spring
  h: Spring
  r: Spring
  text: Spring
  /** quanto o líquido puxa entre este balão e o de cima */
  pull: number
  phase: 'drop' | 'placed' | 'leaving'
  time: number
  /** de 1 a 0: quanto a gota ainda está presa ao campo */
  onField: number
  typing: boolean
}

const DROP = 37
const TIP = 6
const springsOf = (b: Bubble) => [b.x, b.y, b.w, b.h, b.r, b.text]

// no servidor não há o que medir, e o React avisaria
const useBeforePaint = typeof window === 'undefined' ? useEffect : useLayoutEffect

interface GroupProps {
  name: string
  items: Item[]
  /** muda quando a marca muda: o canto é medido de novo */
  look: number
  /** a hora em UTC, só na primeira passada */
  utc: boolean
  /** de onde a gota sai */
  field: RefObject<HTMLElement | null>
  /** as chaves que já entraram: um grupo remontado não repete o movimento */
  played: RefObject<Set<string>>
  onGone: (key: string) => void
  beforeMeasure: () => void
}

/** Mensagens seguidas da mesma pessoa, desenhadas como uma massa só. */
export const Group = memo(
  function Group({ name, items, look, utc, field, played, onGone, beforeMeasure }: GroupProps) {
    const formatTime = useBuiltInTexts().chat.time
    const side = items[0].from
    const root = useRef<HTMLDivElement>(null)
    const texts = useRef<HTMLDivElement>(null)
    const mass = useRef<SVGPathElement>(null)
    const tipPath = useRef<SVGPathElement>(null)
    const bubbles = useRef(new Map<string, Bubble>())
    const stop = useRef<(() => void) | null>(null)
    const clock = useRef(0)
    const fieldGap = useRef(0)
    const cache = useRef<RowCache>(new Map())
    const measured = useRef({ width: 0, height: 0 })

    const draw = useCallback(
      (moving: boolean) => {
        const box = root.current
        const layer = texts.current
        if (!box || !layer) return
        const list = [...bubbles.current.values()]
        const width = box.clientWidth
        const toScreen = (x: number) => (side === 'me' ? width + x : -x)

        const bodies = list.map((b): Body => {
          const w = Math.max(b.w.x, 0)
          const h = Math.max(b.h.x, 0)
          const y = b.top + b.y.x
          const body: Body = { x0: b.x.x - w, x1: b.x.x, y0: y, y1: y + h, radius: b.r.x }
          if (b.typing && moving && b.phase === 'placed') {
            const full = clamp(w / b.width)
            body.bubbles = [0, 1, 2].map((i) => ({
              x: b.x.x - w / 2 + (i - 1) * 14 * full,
              y: y + h / 2 - 10 * full * Math.max(0, Math.sin(clock.current * 5 + i * 0.9)),
              r: Math.min(h / 2, 11),
            }))
          }
          return body
        })
        const pulls = list.slice(1).map((b) => b.pull)

        // enquanto a gota não se solta, o campo de texto faz parte da massa
        let floor = Infinity
        const drop = list.at(-1)
        if (drop?.onField && field.current) {
          const f = field.current.getBoundingClientRect()
          const g = box.getBoundingClientRect()
          const top = f.top - g.top
          fieldGap.current = top - bodies[bodies.length - 1].y1
          floor = top + f.height / 2
          bodies.push({
            x0: f.left - g.right,
            x1: f.right - g.right,
            y0: top,
            y1: top + f.height,
            radius: f.height / 2,
            field: true,
          })
          pulls.push(drop.onField)
        }

        const first = list[0]
        const tip =
          first?.phase === 'placed'
            ? clamp((first.w.x - DROP * 0.8) / (DROP * 0.4)) *
              clamp(first.time / 0.12) *
              clamp(1 + first.x.x / 6)
            : 0
        const d = outline({ bodies, pulls, tip, floor, toScreen, cache: cache.current })
        if (!moving) cache.current.clear()
        mass.current?.setAttribute('d', d)
        const t = TIP * tip
        const top = bodies[0]?.y0 ?? 0
        const edge = bodies[0]?.x1 ?? 0
        tipPath.current?.setAttribute(
          'd',
          d && t > 0.1
            ? `M${toScreen(edge - 4)} ${top}L${toScreen(edge + t)} ${top}L${toScreen(edge)} ${top + t}L${toScreen(edge - 4)} ${top + t}Z`
            : '',
        )
        // sem desenho (no servidor, ou escondido), cada balão tem o próprio fundo
        box.toggleAttribute('data-bl-drawn', !!d)

        // o texto só aparece onde já há líquido
        layer.style.clipPath = moving && d ? `path('${d}')` : ''
        list.forEach((b, i) => {
          const el = layer.children[i] as HTMLElement | undefined
          if (!el) return
          el.style.transform = b.y.x ? `translateY(${b.y.x}px)` : ''
          // apagada, some antes de passar por cima da vizinha
          const fade = b.phase === 'leaving' ? 1 - b.time / 0.1 : 1
          el.style.setProperty('--chat-text', String(clamp(Math.min(b.text.x, fade))))
        })
      },
      [field, side],
    )

    const frame = useCallback(
      (dt: number) => {
        clock.current += dt
        const pairs = [...bubbles.current]
        const gone: string[] = []
        let alive = false
        pairs.forEach(([key, b], i) => {
          const above = pairs[i - 1]?.[1]
          b.time += dt
          springsOf(b).forEach((s) => step(s, dt))
          const gap = above ? b.top + b.y.x - (above.top + above.y.x + above.h.x) : 0
          b.pull = above ? Math.max(clamp(gap / 3), b.pull * Math.exp(-dt / 0.11)) : 0

          // longe do campo o fio se rompe, e o campo volta a ficar liso
          if (i < pairs.length - 1) b.onField = 0
          if (b.onField && (b.onField < 1 || fieldGap.current > 14)) {
            b.onField *= Math.exp(-dt / 0.05)
            if (b.onField < 0.03) b.onField = 0
          }
          if (b.phase === 'drop' && (above ? gap < 4 : b.onField < 0.5)) {
            b.phase = 'placed'
            b.time = 0
            b.w.target = b.width
            b.h.target = b.height
            b.r.target = cornerOf(texts.current)
            b.text.target = 1
            b.x.target = 0
            // a batida sobe pelo grupo, cada vez mais fraca
            for (let j = i - 1, force = 70; j >= 0 && force > 8; j--, force /= 2)
              pairs[j][1].y.v -= force
          }
          if (b.phase === 'leaving' && b.time > 0.12) {
            if (above) b.y.target = above.top + above.height - DROP - b.top
            else b.w.target = b.h.target = b.r.target = 0
            if (b.time > 0.2 && atRest(b.y, 3) && atRest(b.w, 3)) gone.push(key)
          }
          if (b.typing || b.phase !== 'placed' || b.pull > 0.02 || b.onField) alive = true
          else if (!springsOf(b).every((s) => atRest(s))) alive = true
        })
        if (!alive) {
          for (const [, b] of pairs) {
            springsOf(b).forEach(settle)
            b.pull = 0
          }
          stop.current = null
        }
        draw(alive)
        gone.forEach(onGone)
        return alive && !gone.length
      },
      [draw, onGone],
    )

    const measure = useCallback(
      (still: boolean) => {
        const layer = texts.current
        const box = root.current
        if (!layer || !box) return
        const quiet = still || prefersReducedMotion()
        beforeMeasure()
        measured.current = { width: box.clientWidth, height: box.clientHeight }
        const from = field.current?.getBoundingClientRect()
        const radius = cornerOf(layer)
        const next = new Map<string, Bubble>()
        items.forEach((item, i) => {
          const el = layer.children[i] as HTMLElement
          const [width, height, top] = [el.offsetWidth, el.offsetHeight, el.offsetTop]
          const r = item.typing ? DROP / 2 : radius
          const old = bubbles.current.get(item.key)
          const born = !old && !!item.origin && !played.current.has(item.key)
          const dropped = born && item.origin === 'field' && !!from
          const start = dropped ? DROP : 6
          const b: Bubble = old ?? {
            width,
            height,
            top,
            // nasce um pouco para dentro, onde o topo do campo é reto
            x: spring(dropped ? -12 : 0, dropped ? -12 : 0, 420, 36),
            y: spring(0, 0, 260, 21),
            w: spring(born ? start : width, dropped ? DROP : width, 230, 20),
            h: spring(born ? start : height, dropped ? DROP : height, 260, 32),
            r: spring(born ? start / 2 : r, dropped ? DROP / 2 : r, 230, 28),
            text: spring(born ? 0 : 1, dropped ? 0 : 1, 320, 36),
            pull: born ? 1 : 0,
            phase: dropped ? 'drop' : 'placed',
            time: born ? 0 : 1,
            onField: dropped ? 1 : 0,
            typing: !!item.typing,
          }
          played.current.add(item.key)
          if (dropped) {
            const g = layer.getBoundingClientRect()
            b.y.x = from.top - g.top + (from.height - DROP) / 2 - top
          }
          if (old) {
            // uma mensagem de cima saiu ou mudou: esta desliza até o lugar novo
            if (b.phase !== 'leaving') b.y.x += b.top - top
            if (b.phase === 'placed') {
              if (b.typing && !item.typing) b.text = spring(0, 1, 320, 36)
              b.w.target = width
              b.h.target = height
              b.r.target = r
            }
          }
          Object.assign(b, { width, height, top, typing: !!item.typing })
          if (item.leaving && b.phase !== 'leaving') {
            b.phase = 'leaving'
            b.time = 0
            b.w.target = Math.min(DROP, width)
            b.h.target = DROP
            b.r.target = DROP / 2
            b.text.target = 0
            b.onField = 0
          }
          if (quiet && item.leaving) queueMicrotask(() => onGone(item.key))
          else if (quiet) {
            b.x.target = b.y.target = 0
            b.w.target = width
            b.h.target = height
            b.r.target = r
            b.text.target = 1
            springsOf(b).forEach(settle)
            Object.assign(b, { phase: 'placed', pull: 0, onField: 0, time: 1 })
          }
          next.set(item.key, b)
        })
        bubbles.current = next
        draw(!quiet)
        stop.current?.()
        stop.current = quiet ? null : animate(frame)
      },
      [beforeMeasure, draw, field, frame, items, onGone, played],
    )

    const mounted = useRef(false)
    const lastLook = useRef(look)
    useBeforePaint(() => {
      const first = !mounted.current && items.every((i) => !i.origin || played.current.has(i.key))
      measure((first && !items.some((i) => i.typing)) || lastLook.current !== look)
      mounted.current = true
      lastLook.current = look
      // ao sair, `mounted` continua: remontado pelo React, o movimento segue de onde estava
      return () => stop.current?.()
    }, [measure, items, look, utc, played])

    // a largura ou a letra mudou: o texto pode quebrar em outro lugar
    useEffect(() => {
      const box = root.current
      if (!box || typeof ResizeObserver === 'undefined') return
      const observer = new ResizeObserver(() => {
        const { width, height } = measured.current
        if (box.clientWidth !== width || box.clientHeight !== height) measure(true)
      })
      observer.observe(box)
      return () => observer.disconnect()
    }, [measure])

    return (
      <div className="bl-chat-group" data-bl-side={side} role="group" aria-label={name} ref={root}>
        <svg className="bl-chat-mass" aria-hidden="true">
          <path ref={mass} />
          <path ref={tipPath} />
        </svg>
        <div className="bl-chat-messages" ref={texts}>
          {items.map((item) =>
            item.typing ? (
              <div className="bl-chat-message" key={item.key} aria-hidden="true">
                <span className="bl-chat-dots">
                  <i />
                  <i />
                  <i />
                </span>
              </div>
            ) : (
              <p className="bl-chat-message" key={item.key}>
                <span>
                  {splitLinks(item.text).map((part, i) =>
                    part.href ? (
                      <a
                        key={i}
                        className="bl-chat-link"
                        href={part.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {part.text}
                      </a>
                    ) : (
                      part.text
                    ),
                  )}
                  {item.sentAt !== undefined && (
                    <>
                      {' '}
                      <time className="bl-chat-time" dateTime={new Date(item.sentAt).toISOString()}>
                        {formatTime(new Date(item.sentAt), utc ? 'UTC' : undefined)}
                      </time>
                    </>
                  )}
                </span>
              </p>
            ),
          )}
        </div>
      </div>
    )
  },
  (a, b) =>
    a.items.length === b.items.length &&
    a.items.every((item, i) => item === b.items[i]) &&
    a.name === b.name &&
    a.look === b.look &&
    a.utc === b.utc,
)

/** O canto do balão em px, já com o valor da marca. */
function cornerOf(layer: HTMLElement | null) {
  const bubble = layer?.firstElementChild
  return bubble ? parseFloat(getComputedStyle(bubble).borderTopLeftRadius) || 0 : 0
}
