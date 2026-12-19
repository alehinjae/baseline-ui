import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { expectNoA11yViolations } from '../../test/a11y'
import { Chip } from './Chip'

describe('Chip', () => {
  it('o nome diz a ação e inclui o texto visível', async () => {
    const onRemove = vi.fn()
    const { container } = render(
      <Chip onRemove={onRemove} removeLabel="Tirar o filtro">
        Design
      </Chip>,
    )
    await userEvent.click(screen.getByRole('button', { name: 'Tirar o filtro Design' }))
    expect(onRemove).toHaveBeenCalledTimes(1)
    await expectNoA11yViolations(container)
  })

  it('desabilitado não remove, e nunca envia o formulário', async () => {
    const onRemove = vi.fn()
    render(
      <Chip onRemove={onRemove} disabled>
        Design
      </Chip>,
    )
    const chip = screen.getByRole('button')
    await userEvent.click(chip)
    expect(onRemove).not.toHaveBeenCalled()
    expect(chip).toHaveAttribute('type', 'button')
  })
})
