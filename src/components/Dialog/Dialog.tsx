import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import { useCallback, useRef, type ComponentProps, type ReactNode } from 'react'

// Reexporta as partes sem-estilo do Base UI que não precisam de opinião visual
// (Root/Trigger/Portal/Close são só lógica) e adiciona nossa casca visual só
// onde o baseline-ui tem uma opinião de design. Nessas, className soma à
// classe do baseline-ui, como nos demais componentes.
export const Root = BaseDialog.Root
export const Trigger = BaseDialog.Trigger
export const Portal = BaseDialog.Portal
export const Close = BaseDialog.Close

type WithClass<P> = Omit<P, 'className'> & { className?: string }

export type DialogBackdropProps = WithClass<ComponentProps<typeof BaseDialog.Backdrop>>
export type DialogPopupProps = WithClass<ComponentProps<typeof BaseDialog.Popup>>
export type DialogTitleProps = WithClass<ComponentProps<typeof BaseDialog.Title>>
export type DialogDescriptionProps = WithClass<ComponentProps<typeof BaseDialog.Description>>
export interface DialogActionsProps {
  children: ReactNode
}

export function Backdrop({ className = '', ...props }: DialogBackdropProps) {
  return <BaseDialog.Backdrop className={`bl-dialog-backdrop ${className}`.trim()} {...props} />
}

export function Popup({ className = '', initialFocus, ref, ...props }: DialogPopupProps) {
  const popupRef = useRef<HTMLDivElement | null>(null)
  const setRef = useCallback(
    (node: HTMLDivElement | null) => {
      popupRef.current = node
      if (typeof ref === 'function') return ref(node)
      if (ref) ref.current = node
    },
    [ref],
  )

  // O Base UI foca o primeiro controle. Com conteúdo mais alto que a tela, ele
  // costuma ser o botão do fim, e o navegador rolaria até lá: a pessoa abriria
  // o diálogo já no final. Nesse caso o foco vai para o próprio Popup.
  const focusTopWhenScrollable = () => {
    const popup = popupRef.current
    // folga de 1px: as duas medidas são arredondadas pelo navegador
    return popup && popup.scrollHeight > popup.clientHeight + 1 ? popup : true
  }

  return (
    <BaseDialog.Popup
      ref={setRef}
      className={`bl-dialog-popup ${className}`.trim()}
      initialFocus={initialFocus ?? focusTopWhenScrollable}
      {...props}
    />
  )
}

export function Title({ className = '', ...props }: DialogTitleProps) {
  return <BaseDialog.Title className={`bl-dialog-title ${className}`.trim()} {...props} />
}

export function Description({ className = '', ...props }: DialogDescriptionProps) {
  return (
    <BaseDialog.Description className={`bl-dialog-description ${className}`.trim()} {...props} />
  )
}

export function Actions({ children }: DialogActionsProps) {
  return <div className="bl-dialog-actions">{children}</div>
}
