import { Button as BaseButton } from '@base-ui/react/button'
import type { ComponentProps } from 'react'

export interface InlineButtonProps extends Omit<ComponentProps<typeof BaseButton>, 'className'> {
  className?: string
}

export function InlineButton({ className = '', ...props }: InlineButtonProps) {
  return <BaseButton className={`bl-inline-button ${className}`.trim()} {...props} />
}
