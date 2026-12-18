import { Combobox as BaseCombobox } from '@base-ui/react/combobox'
import type { ComponentProps, ReactNode } from 'react'

// Mesma divisão do Select: Portal, Positioner e List ficam dentro do Popup
// (ADR 0021). O nome do campo vem de Field.Label: o Combobox.Label do Base UI
// só serve quando o campo de texto fica dentro da lista.

type WithClass<P> = Omit<P, 'className'> & { className?: string }

export const Root = BaseCombobox.Root

export interface ComboboxInputProps extends WithClass<
  Omit<ComponentProps<typeof BaseCombobox.Input>, 'size'>
> {
  size?: 'md' | 'lg'
  /** sinal antes do texto, como uma lupa; decorativo */
  icon?: ReactNode
}
export interface ComboboxPopupProps extends Omit<
  WithClass<ComponentProps<typeof BaseCombobox.Popup>>,
  'children'
> {
  /** o que aparece quando nada combina; sem ele, a lista vazia não aparece */
  empty?: ReactNode
  children?: ComponentProps<typeof BaseCombobox.List>['children']
}
export interface ComboboxItemProps extends WithClass<ComponentProps<typeof BaseCombobox.Item>> {
  /** complemento curto, à direita */
  detail?: ReactNode
}

export function Input({ size = 'md', icon, className = '', ...props }: ComboboxInputProps) {
  return (
    <BaseCombobox.InputGroup
      data-bl-size={size}
      className={`bl-combobox-control ${className}`.trim()}
    >
      {icon && (
        <span className="bl-combobox-icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <BaseCombobox.Input className="bl-combobox-input" {...props} />
    </BaseCombobox.InputGroup>
  )
}

export function Popup({ empty, className = '', children, ...props }: ComboboxPopupProps) {
  return (
    <BaseCombobox.Portal>
      <BaseCombobox.Positioner className="bl-combobox-positioner" align="start" sideOffset={4}>
        <BaseCombobox.Popup
          {...(empty == null ? { 'data-bl-hide-empty': '' } : {})}
          className={`bl-combobox-popup ${className}`.trim()}
          {...props}
        >
          {/* sempre presente: é uma região que anuncia a mudança */}
          <BaseCombobox.Empty className="bl-combobox-empty">{empty}</BaseCombobox.Empty>
          <BaseCombobox.List>{children}</BaseCombobox.List>
        </BaseCombobox.Popup>
      </BaseCombobox.Positioner>
    </BaseCombobox.Portal>
  )
}

export function Item({ detail, className = '', children, ...props }: ComboboxItemProps) {
  return (
    <BaseCombobox.Item className={`bl-combobox-item ${className}`.trim()} {...props}>
      <span className="bl-combobox-item-text">{children}</span>
      {detail != null && <span className="bl-combobox-item-detail">{detail}</span>}
    </BaseCombobox.Item>
  )
}
