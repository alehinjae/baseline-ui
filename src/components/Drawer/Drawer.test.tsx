import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { expectNoA11yViolations } from '../../test/a11y'
import * as Drawer from './Drawer'

function Example(props: Partial<Drawer.DrawerPopupProps>) {
  return (
    <Drawer.Root>
      <Drawer.Trigger>Abrir</Drawer.Trigger>
      <Drawer.Popup {...props}>
        <Drawer.Title>Filtros</Drawer.Title>
        <Drawer.Body>
          <input aria-label="Nome" />
        </Drawer.Body>
        <Drawer.Actions>
          <Drawer.Close>Aplicar</Drawer.Close>
        </Drawer.Actions>
      </Drawer.Popup>
    </Drawer.Root>
  )
}
const open = async () => {
  await userEvent.click(screen.getByRole('button', { name: 'Abrir' }))
  return screen.findByRole('dialog', { name: 'Filtros' })
}

describe('Drawer', () => {
  it('abre com nome, leva o foco para dentro, e Esc devolve ao gatilho', async () => {
    render(<Example />)
    const trigger = screen.getByRole('button', { name: 'Abrir' })
    const drawer = await open()
    await waitFor(() => expect(drawer).toContainElement(document.activeElement as HTMLElement))
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    await waitFor(() => expect(trigger).toHaveFocus())
  })

  it('tem sempre um botão de fechar, com nome', async () => {
    render(<Example closeLabel="Sair" />)
    await open()
    await userEvent.click(screen.getByRole('button', { name: 'Sair' }))
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
  })

  it('o lado vira atributo', async () => {
    render(<Example side="start" />)
    expect(await open()).toHaveAttribute('data-bl-side', 'start')
  })

  it('não tem violações aberta', async () => {
    render(<Example />)
    await expectNoA11yViolations(await open())
  })
})
