import type { HTMLAttributes } from 'react'
import { Icon } from '../../icons'
import { Button } from '../Button/Button'

export interface PaginationProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** a primeira é 1 */
  page: number
  pageCount: number
  onPageChange: (page: number) => void
  previousLabel?: string
  nextLabel?: string
  statusLabel?: (page: number, pageCount: number) => string
}

export function Pagination({
  page,
  pageCount,
  onPageChange,
  previousLabel = 'Anterior',
  nextLabel = 'Próxima',
  statusLabel = (current, total) => `Página ${current} de ${total}`,
  className = '',
  ...props
}: PaginationProps) {
  // focusableWhenDisabled: na última página, o foco não some de baixo de quem
  // acabou de apertar o botão
  return (
    <nav aria-label="Paginação" className={`bl-pagination ${className}`.trim()} {...props}>
      <Button
        variant="outline"
        disabled={page <= 1}
        focusableWhenDisabled
        onClick={() => onPageChange(page - 1)}
      >
        <Icon name="chevronLeft" />
        {previousLabel}
      </Button>
      <span className="bl-pagination-status" role="status">
        {statusLabel(page, pageCount)}
      </span>
      <Button
        variant="outline"
        disabled={page >= pageCount}
        focusableWhenDisabled
        onClick={() => onPageChange(page + 1)}
      >
        {nextLabel}
        <Icon name="chevronRight" />
      </Button>
    </nav>
  )
}
