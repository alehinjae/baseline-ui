import { Toggle } from '@base-ui/react/toggle'
import { ToggleGroup as BaseToggleGroup } from '@base-ui/react/toggle-group'
import type { ComponentProps } from 'react'

type WithClass<P> = Omit<P, 'className'> & { className?: string }

export interface ToggleGroupRootProps<Value extends string = string> extends WithClass<
  BaseToggleGroup.Props<Value>
> {
  /** itens colados e da mesma largura, para poucas opções curtas */
  attached?: boolean
}
export type ToggleGroupItemProps = WithClass<ComponentProps<typeof Toggle>>

export function Root<Value extends string = string>({
  attached = false,
  className = '',
  ...props
}: ToggleGroupRootProps<Value>) {
  return (
    <BaseToggleGroup<Value>
      {...(attached ? { 'data-bl-attached': '' } : {})}
      className={`bl-toggle-group ${className}`.trim()}
      {...props}
    />
  )
}

export function Item({ className = '', ...props }: ToggleGroupItemProps) {
  return <Toggle className={`bl-toggle-group-item ${className}`.trim()} {...props} />
}
