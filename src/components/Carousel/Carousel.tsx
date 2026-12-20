import { Button as BaseButton } from '@base-ui/react/button'
import {
  Children,
  useEffect,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { Icon } from '../../icons'
import { useBuiltInTexts } from '../LocaleProvider/LocaleProvider'
import { useSeen, useSlides } from './useSlides'

export type CarouselLayout = 'single' | 'strip'

export interface CarouselProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** o que há no carrossel: "Fotos da reforma" */
  'aria-label': string
  /** cada filho é um item */
  children: ReactNode
  layout?: CarouselLayout
  /** monta cada item só quando ele aparece ou está para aparecer */
  lazy?: boolean
  /** o primeiro é 0 */
  index?: number
  defaultIndex?: number
  onIndexChange?: (index: number) => void
  previousLabel?: string
  nextLabel?: string
  /** a contagem começa em 1; `last` só difere de `first` na faixa */
  statusLabel?: (first: number, last: number, count: number) => string
}

const FOCUSABLE = 'a[href], button, input, select, textarea, [tabindex]'

export function Carousel({
  children,
  layout = 'single',
  lazy = false,
  index,
  defaultIndex,
  onIndexChange,
  previousLabel,
  nextLabel,
  statusLabel,
  className = '',
  onKeyDown,
  onPointerEnter,
  onFocus,
  ...props
}: CarouselProps) {
  const texts = useBuiltInTexts().carousel
  const items = Children.toArray(children)
  const count = items.length
  const single = layout === 'single'
  const { viewport, first, last, goTo, scrollProps } = useSlides({
    count,
    index,
    defaultIndex,
    onIndexChange,
    single,
  })
  // um por vez, os vizinhos só são montados quando alguém chega perto;
  // na faixa, um pedaço deles já está à vista
  const [awake, setAwake] = useState(!single)
  const near = awake ? 1 : 0
  const isSeen = useSeen(first - near, last + near)
  const wake = () => setAwake(true)

  // Um por vez, o que está fora da vista sai do teclado e do leitor de tela.
  // A área que rola só recebe foco quando não há nada dentro que receba.
  useEffect(() => {
    const area = viewport.current
    if (!area) return
    ;[...area.children].forEach((slide, i) => slide.toggleAttribute('inert', single && i !== first))
    if (count > 1 && !area.querySelector(FOCUSABLE)) area.tabIndex = 0
    else area.removeAttribute('tabindex')
  })

  const step = single ? 1 : last - first + 1
  const move = (direction: 1 | -1) => {
    wake()
    goTo(first + direction * step)
  }
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event)
    const target = event.target as Element
    // o botão que chegou ao fim cancela todas as teclas, e dali se volta com a seta
    const taken = event.defaultPrevented && !target.closest('.bl-carousel-button')
    if (taken || count < 2 || target.matches('input, textarea, select')) return
    const forward =
      getComputedStyle(event.currentTarget).direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight'
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    move(event.key === forward ? 1 : -1)
  }

  return (
    // as setas são um atalho: os botões fazem o mesmo
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <div
      role="group"
      aria-roledescription="carrossel"
      data-bl-layout={layout}
      className={`bl-carousel ${className}`.trim()}
      onKeyDown={handleKeyDown}
      onPointerEnter={(event) => {
        wake()
        onPointerEnter?.(event)
      }}
      onFocus={(event) => {
        wake()
        onFocus?.(event)
      }}
      {...props}
    >
      <div ref={viewport} className="bl-carousel-viewport" {...scrollProps}>
        {items.map((item, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription="item"
            aria-label={texts.item(i + 1, count)}
            className="bl-carousel-slide"
          >
            {!lazy || isSeen(i) ? item : null}
          </div>
        ))}
      </div>
      {count > 1 && (
        <>
          {/* focusableWhenDisabled: no primeiro e no último, o foco não some de
              baixo de quem acabou de apertar o botão */}
          <BaseButton
            className="bl-carousel-button"
            data-bl-direction="previous"
            aria-label={previousLabel ?? texts.previous}
            disabled={first <= 0}
            focusableWhenDisabled
            onClick={() => move(-1)}
          >
            <Icon name="chevronLeft" />
          </BaseButton>
          <BaseButton
            className="bl-carousel-button"
            data-bl-direction="next"
            aria-label={nextLabel ?? texts.next}
            disabled={last >= count - 1}
            focusableWhenDisabled
            onClick={() => move(1)}
          >
            <Icon name="chevronRight" />
          </BaseButton>
          <div className="bl-carousel-status" role="status">
            {(statusLabel ?? texts.status)(first + 1, last + 1, count)}
          </div>
        </>
      )}
    </div>
  )
}
