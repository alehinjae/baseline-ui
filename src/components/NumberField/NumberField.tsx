import { NumberField as BaseNumberField } from '@base-ui/react/number-field'
import type { ComponentProps, ReactNode } from 'react'
import { Icon } from '../../icons'
import { useBuiltInTexts } from '../LocaleProvider/LocaleProvider'

type WithClass<P> = Omit<P, 'className'> & { className?: string }

export type NumberFieldRootProps = WithClass<ComponentProps<typeof BaseNumberField.Root>>
export interface NumberFieldControlProps extends WithClass<
  Omit<ComponentProps<typeof BaseNumberField.Input>, 'prefix'>
> {
  /** unidade antes do número, como R$ */
  prefix?: ReactNode
  /** unidade depois do número, como kg */
  suffix?: ReactNode
  /** botões de menos e mais */
  steppers?: boolean
  decrementLabel?: string
  incrementLabel?: string
}

export function Root({ className = '', ...props }: NumberFieldRootProps) {
  return <BaseNumberField.Root className={`bl-number-field ${className}`.trim()} {...props} />
}

export function Control({
  prefix,
  suffix,
  steppers = true,
  decrementLabel,
  incrementLabel,
  className = '',
  ...props
}: NumberFieldControlProps) {
  const texts = useBuiltInTexts().numberField
  return (
    <BaseNumberField.Group className={`bl-number-field-control ${className}`.trim()}>
      {steppers && (
        <BaseNumberField.Decrement
          className="bl-number-field-step"
          aria-label={decrementLabel ?? texts.decrement}
        >
          <Icon name="minus" />
        </BaseNumberField.Decrement>
      )}
      {prefix != null && <span className="bl-number-field-unit">{prefix}</span>}
      <BaseNumberField.Input className="bl-number-field-input" {...props} />
      {suffix != null && <span className="bl-number-field-unit">{suffix}</span>}
      {steppers && (
        <BaseNumberField.Increment
          className="bl-number-field-step"
          aria-label={incrementLabel ?? texts.increment}
        >
          <Icon name="plus" />
        </BaseNumberField.Increment>
      )}
    </BaseNumberField.Group>
  )
}
