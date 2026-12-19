import type { HTMLAttributes, ReactNode } from 'react'

export interface PanelLayoutProps extends HTMLAttributes<HTMLDivElement> {
  panel: ReactNode
  /** nome do painel para leitores de tela */
  panelLabel: string
  side?: 'start' | 'end'
  /** largura que a estrutura precisa receber para pôr os dois lado a lado */
  splitAt?: 'md' | 'lg'
  /** o painel quando não cabe ao lado: empilhado, ou fora da página */
  narrow?: 'stack' | 'hide'
}

export function PanelLayout({
  panel,
  panelLabel,
  side = 'start',
  splitAt = 'md',
  narrow = 'stack',
  className = '',
  children,
  ...props
}: PanelLayoutProps) {
  const aside = (
    <aside aria-label={panelLabel} className="bl-panel-layout-panel">
      {panel}
    </aside>
  )
  const content = <div className="bl-panel-layout-content">{children}</div>
  // a ordem no código acompanha a da tela: é a que o teclado e a leitura seguem
  return (
    <div
      data-bl-side={side}
      data-bl-split-at={splitAt}
      data-bl-narrow={narrow}
      className={`bl-panel-layout ${className}`.trim()}
      {...props}
    >
      <div className="bl-panel-layout-grid">
        {side === 'start' && aside}
        {content}
        {side === 'end' && aside}
      </div>
    </div>
  )
}
