import type { HTMLAttributes, ReactNode } from 'react'

export interface PageHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** o h1 da página */
  title: ReactNode
  description?: ReactNode
  /** botões e opções que valem para a página toda */
  actions?: ReactNode
}

export function PageHeader({
  title,
  description,
  actions,
  className = '',
  ...props
}: PageHeaderProps) {
  return (
    <div className={`bl-page-header ${className}`.trim()} {...props}>
      <div className="bl-page-header-text">
        <h1 className="bl-page-header-title">{title}</h1>
        {description != null && <div className="bl-page-header-description">{description}</div>}
      </div>
      {actions != null && <div className="bl-page-header-actions">{actions}</div>}
    </div>
  )
}
