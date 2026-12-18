import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { expectNoA11yViolations } from '../../test/a11y'
import { EmptyState } from './EmptyState'

describe('EmptyState', () => {
  it('o título tem o nível pedido, e o resto só aparece quando existe', async () => {
    const { container, rerender } = render(<EmptyState title="Nada aqui" />)
    expect(screen.getByRole('heading', { level: 2, name: 'Nada aqui' })).toBeInTheDocument()
    expect(container.querySelector('.bl-empty-state')?.children).toHaveLength(1)
    rerender(
      <EmptyState title="Nada aqui" titleAs="h3" action={<button>Criar</button>}>
        Crie o primeiro.
      </EmptyState>,
    )
    expect(screen.getByRole('heading', { level: 3 })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Criar' })).toBeInTheDocument()
    await expectNoA11yViolations(container)
  })
})
