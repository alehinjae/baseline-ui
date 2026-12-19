import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { expectNoA11yViolations } from '../../test/a11y'
import { AppShell } from './AppShell'

describe('AppShell', () => {
  it('monta as regiões da página, e só as que existem', async () => {
    const { container, rerender } = render(<AppShell>Conteúdo</AppShell>)
    expect(screen.getByRole('main')).toHaveTextContent('Conteúdo')
    expect(screen.queryByRole('banner')).not.toBeInTheDocument()
    rerender(
      <AppShell header="Marca" footer="Rodapé">
        Conteúdo
      </AppShell>,
    )
    expect(screen.getByRole('banner')).toHaveTextContent('Marca')
    expect(screen.getByRole('contentinfo')).toHaveTextContent('Rodapé')
    await expectNoA11yViolations(container)
  })

  it('o primeiro Tab para no link de pular, que aponta para o conteúdo', async () => {
    render(<AppShell mainId="miolo">Conteúdo</AppShell>)
    await userEvent.tab()
    const skip = screen.getByRole('link', { name: 'Pular para o conteúdo' })
    expect(skip).toHaveFocus()
    expect(skip).toHaveAttribute('href', '#miolo')
    expect(screen.getByRole('main')).toHaveAttribute('id', 'miolo')
    expect(screen.getByRole('main')).toHaveAttribute('tabindex', '-1')
  })
})
