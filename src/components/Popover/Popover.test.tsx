import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { expectNoA11yViolations } from '../../test/a11y'
import * as Popover from './Popover'

function Example() {
  return (
    <Popover.Root>
      <Popover.Trigger openOnHover delay={0}>
        Saiba mais
      </Popover.Trigger>
      <Popover.Popup>
        <Popover.Title>Prazo</Popover.Title>
        <Popover.Description>Média de 30 pedidos.</Popover.Description>
      </Popover.Popup>
    </Popover.Root>
  )
}
const trigger = () => screen.getByRole('button', { name: 'Saiba mais' })

describe('Popover', () => {
  it('abre com o toque, com nome e descrição', async () => {
    render(<Example />)
    await userEvent.pointer({ keys: '[TouchA]', target: trigger() })
    const popup = await screen.findByRole('dialog', { name: 'Prazo' })
    expect(popup).toHaveAccessibleDescription('Média de 30 pedidos.')
    await expectNoA11yViolations(popup)
  })

  it('com openOnHover, abre ao passar o cursor', async () => {
    render(<Example />)
    await userEvent.hover(trigger())
    expect(await screen.findByRole('dialog')).toBeInTheDocument()
  })

  it('pelo teclado: Enter abre, Esc fecha e devolve o foco', async () => {
    render(<Example />)
    await userEvent.tab()
    await userEvent.keyboard('{Enter}')
    await screen.findByRole('dialog')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    await waitFor(() => expect(trigger()).toHaveFocus())
  })
})
