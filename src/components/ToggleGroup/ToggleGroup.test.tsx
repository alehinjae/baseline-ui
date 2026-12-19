import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { expectNoA11yViolations } from '../../test/a11y'
import * as ToggleGroup from './ToggleGroup'

function Example(props: Partial<ToggleGroup.ToggleGroupRootProps>) {
  return (
    <ToggleGroup.Root aria-label="Tamanho" defaultValue={['p']} {...props}>
      <ToggleGroup.Item value="p">P</ToggleGroup.Item>
      <ToggleGroup.Item value="m">M</ToggleGroup.Item>
      <ToggleGroup.Item value="g">G</ToggleGroup.Item>
    </ToggleGroup.Root>
  )
}
const pressed = () =>
  screen.getAllByRole('button', { pressed: true }).map((button) => button.textContent)

describe('ToggleGroup', () => {
  it('uma por vez: escolher outra solta a primeira', async () => {
    render(<Example />)
    await userEvent.click(screen.getByRole('button', { name: 'M' }))
    expect(pressed()).toEqual(['M'])
  })

  it('com multiple, várias ficam marcadas', async () => {
    render(<Example multiple />)
    await userEvent.click(screen.getByRole('button', { name: 'G' }))
    expect(pressed()).toEqual(['P', 'G'])
  })

  it('tocar de novo desmarca: o valor pode ficar vazio', async () => {
    render(<Example />)
    await userEvent.click(screen.getByRole('button', { name: 'P' }))
    expect(screen.queryAllByRole('button', { pressed: true })).toEqual([])
  })

  it('attached vira atributo, só quando pedido', () => {
    const { rerender } = render(<Example />)
    const group = screen.getByRole('group', { name: 'Tamanho' })
    expect(group).not.toHaveAttribute('data-bl-attached')
    rerender(<Example attached />)
    expect(group).toHaveAttribute('data-bl-attached')
  })

  it('não tem violações', async () => {
    const { container } = render(<Example />)
    await expectNoA11yViolations(container)
  })
})
