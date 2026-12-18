import type { HTMLAttributes, ReactNode } from 'react'

// Badges marcam CATEGORIAS visuais, não status do sistema. Para status com
// significado (sucesso/erro/aviso), use o Alert — lá os nomes são semânticos
// de propósito. As seis de categoria não dizem a cor: cada marca escolhe a sua.
export type BadgeVariant =
  | 'gray'
  | 'blue'
  | 'green'
  | 'orange'
  | 'red'
  | `category-${1 | 2 | 3 | 4 | 5 | 6}`
  | DeprecatedBadgeVariant

/** @deprecated Até a 1.0: `purple` é `category-1` e `pink` é `category-2`. */
export type DeprecatedBadgeVariant = 'purple' | 'pink'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  children: ReactNode
}

export function Badge({ variant = 'gray', className = '', children, ...props }: BadgeProps) {
  return (
    <span data-bl-variant={variant} className={`bl-badge ${className}`.trim()} {...props}>
      {children}
    </span>
  )
}
