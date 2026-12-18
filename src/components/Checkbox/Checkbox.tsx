import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox'
import type { ComponentProps, ReactNode } from 'react'
import { Icon } from '../../icons'

export interface CheckboxProps extends Omit<
  ComponentProps<typeof BaseCheckbox.Root>,
  'className' | 'children'
> {
  /** o texto ao lado: dá o nome e também marca ao ser tocado */
  children: ReactNode
  className?: string
}

// O texto faz parte do componente: sozinha, a caixa teria 16px de alvo e
// ninguém saberia o que ela marca.
export function Checkbox({ children, className = '', ...props }: CheckboxProps) {
  return (
    <label className={`bl-checkbox ${className}`.trim()}>
      <BaseCheckbox.Root className="bl-checkbox-box" {...props}>
        <BaseCheckbox.Indicator
          className="bl-checkbox-mark"
          render={(markProps, state) => (
            <span {...markProps}>
              <Icon name={state.indeterminate ? 'minus' : 'check'} />
            </span>
          )}
        />
      </BaseCheckbox.Root>
      <span className="bl-checkbox-text">{children}</span>
    </label>
  )
}
