import { Popover as BasePopover } from '@base-ui/react/popover'
import type { ComponentProps } from 'react'

type WithClass<P> = Omit<P, 'className'> & { className?: string }

export const Root = BasePopover.Root
export const Trigger = BasePopover.Trigger
export const Close = BasePopover.Close

export interface PopoverPopupProps extends WithClass<ComponentProps<typeof BasePopover.Popup>> {
  /** lado preferido: vira para o outro quando não cabe */
  side?: 'top' | 'bottom'
  align?: 'start' | 'center' | 'end'
}
export type PopoverTitleProps = WithClass<ComponentProps<typeof BasePopover.Title>>
export type PopoverDescriptionProps = WithClass<ComponentProps<typeof BasePopover.Description>>

export function Popup({
  side = 'bottom',
  align = 'center',
  className = '',
  ...props
}: PopoverPopupProps) {
  return (
    <BasePopover.Portal>
      <BasePopover.Positioner
        className="bl-popover-positioner"
        side={side}
        align={align}
        sideOffset={6}
        collisionPadding={8}
      >
        <BasePopover.Popup className={`bl-popover-popup ${className}`.trim()} {...props} />
      </BasePopover.Positioner>
    </BasePopover.Portal>
  )
}

export function Title({ className = '', ...props }: PopoverTitleProps) {
  return <BasePopover.Title className={`bl-popover-title ${className}`.trim()} {...props} />
}

export function Description({ className = '', ...props }: PopoverDescriptionProps) {
  return (
    <BasePopover.Description className={`bl-popover-description ${className}`.trim()} {...props} />
  )
}
