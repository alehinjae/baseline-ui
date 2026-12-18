import type { HTMLAttributes, ReactNode } from 'react'

export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title: ReactNode
  /** nível do título na página, sem mudar a aparência */
  titleAs?: 'h2' | 'h3' | 'h4'
  /** o próximo passo, em geral um Button */
  action?: ReactNode
}

export function EmptyState({
  title,
  titleAs: Title = 'h2',
  action,
  children,
  className = '',
  ...props
}: EmptyStateProps) {
  return (
    <div className={`bl-empty-state ${className}`.trim()} {...props}>
      <Title className="bl-empty-state-title">{title}</Title>
      {children != null && <div className="bl-empty-state-text">{children}</div>}
      {action != null && <div className="bl-empty-state-action">{action}</div>}
    </div>
  )
}
