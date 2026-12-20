import type { HTMLAttributes } from 'react'
import { useBuiltInTexts } from '../LocaleProvider/LocaleProvider'

export type SpinnerSize = 'sm' | 'md' | 'lg'

export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  size?: SpinnerSize
  /** anunciado por leitores de tela via role="status" */
  label?: string
}

export function Spinner({ size = 'md', label, className = '', ...props }: SpinnerProps) {
  const texts = useBuiltInTexts().spinner
  return (
    <span
      role="status"
      aria-label={label ?? texts.label}
      data-bl-size={size}
      className={`bl-spinner ${className}`.trim()}
      {...props}
    />
  )
}
