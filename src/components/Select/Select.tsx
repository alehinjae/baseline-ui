import { Select as BaseSelect } from '@base-ui/react/select'
import type { ComponentProps, ReactNode } from 'react'
import { Icon } from '../../icons'

// O Base UI divide a lista em sete partes, sempre na mesma ordem. Aqui elas
// viram duas, Popup e Item: quem usa não consegue montar errado (ADR 0021).

type WithClass<P> = Omit<P, 'className'> & { className?: string }

export type SelectRootProps<
  Value,
  Multiple extends boolean | undefined = false,
> = BaseSelect.Root.Props<Value, Multiple>
export type SelectLabelProps = WithClass<ComponentProps<typeof BaseSelect.Label>>
export interface SelectTriggerProps extends Omit<
  WithClass<ComponentProps<typeof BaseSelect.Trigger>>,
  'children'
> {
  /** texto enquanto nada foi escolhido */
  placeholder?: ReactNode
}
export interface SelectPopupProps extends WithClass<ComponentProps<typeof BaseSelect.Popup>> {
  align?: 'start' | 'center' | 'end'
}
export type SelectItemProps = WithClass<ComponentProps<typeof BaseSelect.Item>>

// modal={false}: a lista aberta não trava a rolagem nem muda a largura da página
export function Root<Value, Multiple extends boolean | undefined = false>(
  props: SelectRootProps<Value, Multiple>,
) {
  return <BaseSelect.Root modal={false} {...props} />
}

export function Label({ className = '', ...props }: SelectLabelProps) {
  return <BaseSelect.Label className={`bl-select-label ${className}`.trim()} {...props} />
}

export function Trigger({ placeholder, className = '', ...props }: SelectTriggerProps) {
  return (
    <BaseSelect.Trigger className={`bl-select-trigger ${className}`.trim()} {...props}>
      <BaseSelect.Value className="bl-select-value" placeholder={placeholder} />
      <BaseSelect.Icon className="bl-select-icon">
        <Icon name="chevronDown" />
      </BaseSelect.Icon>
    </BaseSelect.Trigger>
  )
}

export function Popup({ align = 'start', className = '', children, ...props }: SelectPopupProps) {
  return (
    <BaseSelect.Portal>
      <BaseSelect.Positioner
        className="bl-select-positioner"
        align={align}
        sideOffset={4}
        alignItemWithTrigger={false}
      >
        <BaseSelect.Popup className={`bl-select-popup ${className}`.trim()} {...props}>
          <BaseSelect.List>{children}</BaseSelect.List>
        </BaseSelect.Popup>
      </BaseSelect.Positioner>
    </BaseSelect.Portal>
  )
}

export function Item({ className = '', children, ...props }: SelectItemProps) {
  return (
    <BaseSelect.Item className={`bl-select-item ${className}`.trim()} {...props}>
      <BaseSelect.ItemText className="bl-select-item-text">{children}</BaseSelect.ItemText>
      <BaseSelect.ItemIndicator className="bl-select-item-mark">
        <Icon name="check" />
      </BaseSelect.ItemIndicator>
    </BaseSelect.Item>
  )
}
