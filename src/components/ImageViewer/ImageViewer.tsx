import { Button as BaseButton } from '@base-ui/react/button'
import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import {
  useEffect,
  useState,
  type ComponentProps,
  type ImgHTMLAttributes,
  type KeyboardEvent,
} from 'react'
import { Icon } from '../../icons'
import { Carousel } from '../Carousel/Carousel'
import { useSeen, useSlides } from '../Carousel/useSlides'
import { useBuiltInTexts } from '../LocaleProvider/LocaleProvider'
import { Spinner } from '../Spinner/Spinner'

export interface ViewerImage extends ImgHTMLAttributes<HTMLImageElement> {
  src: string
  /** o que a imagem mostra */
  alt: string
  /** versão pequena, para a fileira de baixo; sem ela, usa `src` */
  thumbnail?: string
}

export interface ImageViewerProps {
  images: ViewerImage[]
  /** dá nome à janela: "Fotos da reforma" */
  title: string
  open: boolean
  onOpenChange: (open: boolean) => void
  /** a primeira é 0 */
  index?: number
  defaultIndex?: number
  onIndexChange?: (index: number) => void
  /** para onde o foco vai ao fechar, se quem abriu não estiver mais à vista */
  finalFocus?: ComponentProps<typeof BaseDialog.Popup>['finalFocus']
  closeLabel?: string
  previousLabel?: string
  nextLabel?: string
  loadingLabel?: string
  errorLabel?: string
  /** a contagem começa em 1 */
  statusLabel?: (position: number, count: number) => string
  thumbnailLabel?: (position: number, count: number) => string
  className?: string
}

function Picture({
  image,
  loadingLabel,
  errorLabel,
}: {
  image: ViewerImage
  loadingLabel: string
  errorLabel: string
}) {
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading')
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- thumbnail não é atributo de <img>
  const { thumbnail, alt, className = '', ...rest } = image
  if (state === 'error') return <p className="bl-image-viewer-error">{errorLabel}</p>
  return (
    <>
      {state === 'loading' && <Spinner label={loadingLabel} />}
      <img
        decoding="async"
        draggable={false}
        {...rest}
        alt={alt}
        data-bl-state={state}
        className={`bl-image-viewer-image ${className}`.trim()}
        onLoad={() => setState('ready')}
        onError={() => setState('error')}
      />
    </>
  )
}

function Thumbnails({
  images,
  index,
  onSelect,
  label,
}: {
  images: ViewerImage[]
  index: number
  onSelect: (index: number) => void
  label: (position: number, count: number) => string
}) {
  const { viewport, first, last, scrollProps } = useSlides({ count: images.length })
  const isSeen = useSeen(first - 1, last + 1)
  useEffect(() => {
    viewport.current?.children[index]?.scrollIntoView?.({ inline: 'center', block: 'nearest' })
  }, [index, viewport])

  return (
    <div ref={viewport} className="bl-image-viewer-thumbnails" {...scrollProps}>
      {/* eslint-disable-next-line @typescript-eslint/no-unused-vars -- o nome vem do botão */}
      {images.map(({ src, thumbnail = src, alt, className, ...rest }, i) => (
        <BaseButton
          key={i}
          className="bl-image-viewer-thumbnail"
          aria-label={label(i + 1, images.length)}
          aria-current={i === index || undefined}
          // um ponto só no Tab: dali, as setas andam
          tabIndex={i === index ? 0 : -1}
          onClick={() => onSelect(i)}
        >
          {isSeen(i) && <img decoding="async" draggable={false} {...rest} src={thumbnail} alt="" />}
        </BaseButton>
      ))}
    </div>
  )
}

export function ImageViewer({
  images,
  title,
  open,
  onOpenChange,
  index,
  defaultIndex = 0,
  onIndexChange,
  finalFocus,
  closeLabel,
  previousLabel,
  nextLabel,
  loadingLabel,
  errorLabel,
  statusLabel,
  thumbnailLabel,
  className = '',
}: ImageViewerProps) {
  const texts = useBuiltInTexts().imageViewer
  const [own, setOwn] = useState(defaultIndex)
  const count = images.length
  const current = Math.max(0, Math.min(index ?? own, count - 1))
  const select = (next: number) => {
    if (next < 0 || next >= count || next === current) return
    setOwn(next)
    onIndexChange?.(next)
  }
  // as setas valem com o foco em qualquer parte da janela
  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.defaultPrevented) return
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    const rtl = getComputedStyle(event.currentTarget).direction === 'rtl'
    event.preventDefault()
    select(current + ((event.key === 'ArrowRight') === rtl ? -1 : 1))
  }

  return (
    <BaseDialog.Root open={open} onOpenChange={(next) => onOpenChange(next)}>
      <BaseDialog.Portal>
        <BaseDialog.Popup
          className={`bl-image-viewer ${className}`.trim()}
          onKeyDown={handleKeyDown}
          finalFocus={finalFocus}
        >
          <div className="bl-image-viewer-header">
            <BaseDialog.Title className="bl-image-viewer-title">{title}</BaseDialog.Title>
            <BaseDialog.Close
              className="bl-image-viewer-close"
              aria-label={closeLabel ?? texts.close}
            >
              <Icon name="close" />
            </BaseDialog.Close>
          </div>
          <Carousel
            className="bl-image-viewer-stage"
            aria-label={title}
            lazy
            index={current}
            onIndexChange={select}
            previousLabel={previousLabel ?? texts.previous}
            nextLabel={nextLabel ?? texts.next}
            statusLabel={(position) => (statusLabel ?? texts.status)(position, count)}
          >
            {images.map((image, i) => (
              // atalho do mouse: o teclado fecha com Esc e com o botão
              // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
              <div
                key={i}
                className="bl-image-viewer-slide"
                onClick={(event) => {
                  if (event.target === event.currentTarget) onOpenChange(false)
                }}
              >
                <Picture
                  image={image}
                  loadingLabel={loadingLabel ?? texts.loading}
                  errorLabel={errorLabel ?? texts.error}
                />
              </div>
            ))}
          </Carousel>
          {count > 1 && (
            <Thumbnails
              images={images}
              index={current}
              onSelect={select}
              label={thumbnailLabel ?? texts.thumbnail}
            />
          )}
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  )
}
