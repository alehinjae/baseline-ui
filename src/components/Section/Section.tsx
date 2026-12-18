import { useId, type HTMLAttributes, type ReactNode } from 'react'

export interface SectionProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: ReactNode
  /** nível do título na página, sem mudar a aparência */
  titleAs?: 'h2' | 'h3'
  description?: ReactNode
  /** ação que vale só para esta seção */
  actions?: ReactNode
}

export function Section({
  title,
  titleAs: Title = 'h2',
  description,
  actions,
  className = '',
  children,
  ...props
}: SectionProps) {
  const id = useId()
  return (
    <section aria-labelledby={id} className={`bl-section ${className}`.trim()} {...props}>
      <div className="bl-section-head">
        <div className="bl-section-text">
          <Title id={id} className="bl-section-title">
            {title}
          </Title>
          {description != null && <div className="bl-section-description">{description}</div>}
        </div>
        {actions}
      </div>
      {children}
    </section>
  )
}
