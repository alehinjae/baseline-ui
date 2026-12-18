import type { HTMLAttributes } from 'react'

export type SkeletonVariant = 'text' | 'block'

export interface SkeletonProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  variant?: SkeletonVariant
}

// Some para leitores de tela: quem anuncia a espera é a região que carrega,
// com aria-busy. O tamanho vem de quem usa, igual ao do conteúdo que vai chegar.
export function Skeleton({ variant = 'text', className = '', ...props }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      data-bl-variant={variant}
      className={`bl-skeleton ${className}`.trim()}
      {...props}
    />
  )
}
