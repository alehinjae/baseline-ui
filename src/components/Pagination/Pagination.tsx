import type { HTMLAttributes } from 'react'
import { Icon } from '../../icons'
import { Button } from '../Button/Button'
import { useBuiltInTexts } from '../LocaleProvider/LocaleProvider'

export interface PaginationProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** a primeira é 1 */
  page: number
  pageCount: number
  onPageChange: (page: number) => void
  previousLabel?: string
  nextLabel?: string
  statusLabel?: (page: number, pageCount: number) => string
  /** o nome da navegação para o leitor de tela */
  'aria-label'?: string
}

export function Pagination({
  page,
  pageCount,
  onPageChange,
  previousLabel,
  nextLabel,
  statusLabel,
  'aria-label': label,
  className = '',
  ...props
}: PaginationProps) {
  const texts = useBuiltInTexts().pagination
  // focusableWhenDisabled: na última página, o foco não some de baixo de quem
  // acabou de apertar o botão
  return (
    <nav
      aria-label={label ?? texts.label}
      className={`bl-pagination ${className}`.trim()}
      {...props}
    >
      <Button
        variant="outline"
        disabled={page <= 1}
        focusableWhenDisabled
        onClick={() => onPageChange(page - 1)}
      >
        <Icon name="chevronLeft" />
        {previousLabel ?? texts.previous}
      </Button>
      <span className="bl-pagination-status" role="status">
        {(statusLabel ?? texts.status)(page, pageCount)}
      </span>
      <Button
        variant="outline"
        disabled={page >= pageCount}
        focusableWhenDisabled
        onClick={() => onPageChange(page + 1)}
      >
        {nextLabel ?? texts.next}
        <Icon name="chevronRight" />
      </Button>
    </nav>
  )
}
