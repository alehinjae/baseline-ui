import { ScrollArea as BaseScrollArea } from '@base-ui/react/scroll-area'
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
} from 'react'

/** Quanto tempo a barra fica à vista quando o conteúdo passa a não caber. */
const NOTICE_MS = 1500

export interface ScrollAreaProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'className' | 'style'
> {
  /** a caixa de fora: é nela que vai a altura (`height` ou `max-height`) */
  className?: string
  style?: CSSProperties
  /** o elemento que rola, para medir ou rolar até um ponto */
  viewportRef?: Ref<HTMLDivElement>
  children: ReactNode
}

/**
 * A rolagem é a do navegador; a barra flutua por cima e não toma largura do
 * conteúdo. Ela aparece com o mouse, ao rolar, pelo teclado e, por um instante,
 * quando o conteúdo passa a não caber. `role`, `aria-*` e eventos vão para o
 * elemento que rola.
 */
export function ScrollArea({
  className = '',
  style,
  viewportRef,
  tabIndex = 0,
  children,
  ...props
}: ScrollAreaProps) {
  const viewport = useRef<HTMLDivElement | null>(null)
  const content = useRef<HTMLDivElement>(null)
  const [notice, setNotice] = useState(false)

  const keep = useCallback(
    (el: HTMLDivElement | null) => {
      viewport.current = el
      if (typeof viewportRef === 'function') viewportRef(el)
      else if (viewportRef) viewportRef.current = el
    },
    [viewportRef],
  )

  // Avisa só na passagem de "cabe" para "rola": não ao abrir, nem a cada item novo.
  useEffect(() => {
    const el = viewport.current
    const inner = content.current
    if (!el || !inner || typeof ResizeObserver === 'undefined') return
    let scrolled: boolean | null = null
    let hide: ReturnType<typeof setTimeout> | undefined
    const check = () => {
      // mede o conteúdo, e não o scrollHeight: uma animação com transform no
      // conteúdo aumenta o scrollHeight por um instante, sem a área rolar de fato
      const css = getComputedStyle(el)
      const room = el.clientHeight - parseFloat(css.paddingTop) - parseFloat(css.paddingBottom)
      const scrolls = inner.offsetHeight > room + 1
      if (scrolled === false && scrolls) {
        setNotice(true)
        clearTimeout(hide)
        hide = setTimeout(() => setNotice(false), NOTICE_MS)
      } else if (!scrolls) {
        clearTimeout(hide)
        setNotice(false)
      }
      scrolled = scrolls
    }
    const observer = new ResizeObserver(check)
    observer.observe(el)
    observer.observe(inner)
    return () => {
      observer.disconnect()
      clearTimeout(hide)
    }
  }, [])

  return (
    <BaseScrollArea.Root
      className={`bl-scroll-area ${className}`.trim()}
      style={style}
      data-bl-notice={notice || undefined}
    >
      <BaseScrollArea.Viewport
        {...props}
        tabIndex={tabIndex}
        ref={keep}
        className="bl-scroll-area-viewport"
      >
        <BaseScrollArea.Content ref={content} className="bl-scroll-area-content">
          {children}
        </BaseScrollArea.Content>
      </BaseScrollArea.Viewport>
      {/* sempre montada, para poder entrar e sair com transição */}
      <BaseScrollArea.Scrollbar className="bl-scroll-area-scrollbar" keepMounted>
        <BaseScrollArea.Thumb className="bl-scroll-area-thumb" />
      </BaseScrollArea.Scrollbar>
    </BaseScrollArea.Root>
  )
}
