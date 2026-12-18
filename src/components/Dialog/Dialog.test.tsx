import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Button } from '../Button/Button'
import * as Dialog from './Dialog'

function Example() {
  return (
    <Dialog.Root>
      <Dialog.Trigger render={<Button variant="outline" />}>Abrir</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup>
          <Dialog.Title>Confirmar ação</Dialog.Title>
          <Dialog.Description>Isso não pode ser desfeito.</Dialog.Description>
          <Dialog.Actions>
            <Dialog.Close render={<Button variant="ghost" />}>Cancelar</Dialog.Close>
            <Button variant="danger">Confirmar</Button>
          </Dialog.Actions>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

describe('Dialog', () => {
  it('abre ao clicar no trigger, com título e descrição acessíveis', async () => {
    render(<Example />)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Abrir' }))
    const dialog = screen.getByRole('dialog')
    expect(dialog).toHaveAccessibleName('Confirmar ação')
    expect(dialog).toHaveAccessibleDescription('Isso não pode ser desfeito.')
  })

  it('move o foco pra dentro do popup ao abrir (focus trap do Base UI)', async () => {
    render(<Example />)
    await userEvent.click(screen.getByRole('button', { name: 'Abrir' }))
    const dialog = screen.getByRole('dialog')
    // o Base UI move o foco no quadro de animação seguinte
    await waitFor(() => expect(screen.getByRole('button', { name: 'Cancelar' })).toHaveFocus())
    expect(dialog).toContainElement(document.activeElement as HTMLElement)
  })

  it('fecha com Escape e devolve o foco ao trigger', async () => {
    render(<Example />)
    const trigger = screen.getByRole('button', { name: 'Abrir' })
    await userEvent.click(trigger)
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    await userEvent.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(document.activeElement).toBe(trigger)
  })

  it('fecha ao clicar em Cancelar', async () => {
    render(<Example />)
    await userEvent.click(screen.getByRole('button', { name: 'Abrir' }))
    await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('className soma à classe do baseline-ui em todas as partes estilizadas', () => {
    render(
      <Dialog.Root open>
        <Dialog.Portal>
          <Dialog.Backdrop className="a" data-testid="backdrop" />
          <Dialog.Popup className="b">
            <Dialog.Title className="c">Título</Dialog.Title>
            <Dialog.Description className="d">Descrição</Dialog.Description>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>,
    )
    expect(screen.getByTestId('backdrop')).toHaveClass('bl-dialog-backdrop', 'a')
    expect(screen.getByRole('dialog')).toHaveClass('bl-dialog-popup', 'b')
    expect(screen.getByText('Título')).toHaveClass('bl-dialog-title', 'c')
    expect(screen.getByText('Descrição')).toHaveClass('bl-dialog-description', 'd')
  })

  describe('com conteúdo mais alto que a tela', () => {
    afterEach(() => vi.restoreAllMocks())

    // jsdom não calcula layout: simula um popup que precisa rolar
    function simulateOverflow() {
      vi.spyOn(HTMLElement.prototype, 'scrollHeight', 'get').mockReturnValue(900)
      vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(400)
    }

    it('foca o próprio popup, para abrir no topo e não no botão do fim', async () => {
      simulateOverflow()
      render(<Example />)
      await userEvent.click(screen.getByRole('button', { name: 'Abrir' }))
      await waitFor(() => expect(screen.getByRole('dialog')).toHaveFocus())
    })

    it('respeita o initialFocus e o ref de quem usa', async () => {
      simulateOverflow()
      const popup = createRef<HTMLDivElement>()
      const target = createRef<HTMLButtonElement>()
      render(
        <Dialog.Root defaultOpen>
          <Dialog.Portal>
            <Dialog.Popup ref={popup} initialFocus={target}>
              <Dialog.Title>Título</Dialog.Title>
              <button>Primeiro</button>
              <button ref={target}>Escolhido</button>
            </Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>,
      )
      await waitFor(() => expect(screen.getByRole('button', { name: 'Escolhido' })).toHaveFocus())
      expect(popup.current).toBe(screen.getByRole('dialog'))
    })
  })
})
