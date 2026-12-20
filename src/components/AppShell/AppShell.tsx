import type { HTMLAttributes, ReactNode } from 'react'
import { useBuiltInTexts } from '../LocaleProvider/LocaleProvider'

export interface AppShellProps extends HTMLAttributes<HTMLDivElement> {
  /** navegação e marca do produto */
  header?: ReactNode
  footer?: ReactNode
  /** primeiro link da página, visível só com o foco do teclado */
  skipLabel?: string
  mainId?: string
}

export function AppShell({
  header,
  footer,
  skipLabel,
  mainId = 'conteudo',
  className = '',
  children,
  ...props
}: AppShellProps) {
  const texts = useBuiltInTexts().appShell
  return (
    <div className={`bl-app-shell ${className}`.trim()} {...props}>
      <a className="bl-app-shell-skip" href={`#${mainId}`}>
        {skipLabel ?? texts.skip}
      </a>
      {header != null && (
        <header className="bl-app-shell-header">
          <div className="bl-app-shell-inner">{header}</div>
        </header>
      )}
      {/* tabIndex: sem ele, o link de pular rola a página, mas não leva o foco */}
      <main id={mainId} tabIndex={-1} className="bl-app-shell-main">
        {children}
      </main>
      {footer != null && (
        <footer className="bl-app-shell-footer">
          <div className="bl-app-shell-inner">{footer}</div>
        </footer>
      )}
    </div>
  )
}
