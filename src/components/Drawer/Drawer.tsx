import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import type { ComponentProps, HTMLAttributes } from 'react'
import { Icon } from '../../icons'
import { useBuiltInTexts } from '../LocaleProvider/LocaleProvider'

// Mesmo motor do Dialog: foco preso, Esc e toque fora fecham. Muda o lugar:
// presa à borda e da altura da tela, com o miolo rolando entre topo e ações.

type WithClass<P> = Omit<P, 'className'> & { className?: string }

export const Root = BaseDialog.Root
export const Trigger = BaseDialog.Trigger
export const Close = BaseDialog.Close

export type DrawerSide = 'start' | 'end'

export interface DrawerPopupProps extends WithClass<ComponentProps<typeof BaseDialog.Popup>> {
  side?: DrawerSide
  /** nome do botão de fechar, para leitores de tela */
  closeLabel?: string
}
export type DrawerTitleProps = WithClass<ComponentProps<typeof BaseDialog.Title>>
export type DrawerBodyProps = HTMLAttributes<HTMLDivElement>
export type DrawerActionsProps = HTMLAttributes<HTMLDivElement>

export function Popup({
  side = 'end',
  closeLabel,
  className = '',
  children,
  ...props
}: DrawerPopupProps) {
  const texts = useBuiltInTexts().drawer
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className="bl-drawer-backdrop" />
      <BaseDialog.Popup
        data-bl-side={side}
        className={`bl-drawer-popup ${className}`.trim()}
        {...props}
      >
        {children}
        {/* sempre presente: leitores de tela por toque dependem dele para sair */}
        <BaseDialog.Close className="bl-drawer-close" aria-label={closeLabel ?? texts.close}>
          <Icon name="close" />
        </BaseDialog.Close>
      </BaseDialog.Popup>
    </BaseDialog.Portal>
  )
}

export function Title({ className = '', ...props }: DrawerTitleProps) {
  return <BaseDialog.Title className={`bl-drawer-title ${className}`.trim()} {...props} />
}

export function Body({ className = '', ...props }: DrawerBodyProps) {
  return <div className={`bl-drawer-body ${className}`.trim()} {...props} />
}

export function Actions({ className = '', ...props }: DrawerActionsProps) {
  return <div className={`bl-drawer-actions ${className}`.trim()} {...props} />
}
