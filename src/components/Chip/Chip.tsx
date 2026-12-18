import { useId, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { Icon } from '../../icons'

export interface ChipProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'onClick' | 'children'
> {
  children: ReactNode
  onRemove: () => void
  /** lido antes do texto por leitores de tela: “Remover Maria” */
  removeLabel?: string
}

// O chip inteiro é o botão: um X de 16px dentro dele seria um alvo pequeno
// demais. O nome inclui o texto visível, como pede a WCAG 2.5.3.
export function Chip({
  children,
  onRemove,
  removeLabel = 'Remover',
  className = '',
  ...props
}: ChipProps) {
  const id = useId()
  return (
    <button
      type="button"
      aria-labelledby={`${id}action ${id}text`}
      className={`bl-chip ${className}`.trim()}
      onClick={onRemove}
      {...props}
    >
      <span id={`${id}action`} className="bl-chip-action">
        {removeLabel}
      </span>
      <span id={`${id}text`} className="bl-chip-text">
        {children}
      </span>
      <Icon name="close" />
    </button>
  )
}
