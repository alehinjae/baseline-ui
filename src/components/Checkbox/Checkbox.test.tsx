import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { expectNoA11yViolations } from '../../test/a11y'
import { Checkbox } from './Checkbox'

describe('Checkbox', () => {
  it('o texto dá o nome e também marca', async () => {
    const onCheckedChange = vi.fn()
    render(<Checkbox onCheckedChange={onCheckedChange}>Receber</Checkbox>)
    const box = screen.getByRole('checkbox', { name: 'Receber' })
    await userEvent.click(screen.getByText('Receber'))
    expect(box).toBeChecked()
    expect(onCheckedChange).toHaveBeenCalledTimes(1)
  })

  it('Espaço alterna, e Enter não', async () => {
    render(<Checkbox>Receber</Checkbox>)
    const box = screen.getByRole('checkbox')
    await userEvent.tab()
    await userEvent.keyboard(' ')
    expect(box).toBeChecked()
    await userEvent.keyboard('{Enter}')
    expect(box).toBeChecked()
  })

  it('parcial é anunciado como misto', () => {
    render(<Checkbox indeterminate>Todos</Checkbox>)
    expect(screen.getByRole('checkbox')).toHaveAttribute('aria-checked', 'mixed')
  })

  it('desabilitado não muda', async () => {
    render(<Checkbox disabled>Receber</Checkbox>)
    await userEvent.click(screen.getByText('Receber'))
    expect(screen.getByRole('checkbox')).not.toBeChecked()
  })

  it('não tem violações', async () => {
    const { container } = render(<Checkbox defaultChecked>Receber</Checkbox>)
    await expectNoA11yViolations(container)
  })
})
