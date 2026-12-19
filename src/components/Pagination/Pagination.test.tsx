import { useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { expectNoA11yViolations } from '../../test/a11y'
import { Pagination } from './Pagination'

function Example({ start = 1 }) {
  const [page, setPage] = useState(start)
  return <Pagination page={page} pageCount={3} onPageChange={setPage} />
}

describe('Pagination', () => {
  it('anda de uma em uma e anuncia a página', async () => {
    const { container } = render(<Example />)
    await userEvent.click(screen.getByRole('button', { name: 'Próxima' }))
    expect(screen.getByRole('status')).toHaveTextContent('Página 2 de 3')
    await expectNoA11yViolations(container)
  })

  it('na última página, o botão para, mas o foco continua nele', async () => {
    render(<Example start={2} />)
    const next = screen.getByRole('button', { name: 'Próxima' })
    await userEvent.click(next)
    expect(next).toHaveAttribute('aria-disabled', 'true')
    expect(next).toHaveFocus()
    await userEvent.click(next)
    expect(screen.getByRole('status')).toHaveTextContent('Página 3 de 3')
  })
})
