import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { expectNoA11yViolations } from '../../test/a11y'
import * as Popover from '../Popover/Popover'
import { InlineButton } from './InlineButton'

describe('InlineButton', () => {
  it('é um botão que não envia formulário', () => {
    render(<InlineButton>Censo</InlineButton>)
    expect(screen.getByRole('button', { name: 'Censo' })).toHaveAttribute('type', 'button')
  })

  it('responde ao clique e ao teclado', async () => {
    const onClick = vi.fn()
    render(<InlineButton onClick={onClick}>Censo</InlineButton>)
    await userEvent.click(screen.getByRole('button'))
    await userEvent.keyboard('{Enter}')
    expect(onClick).toHaveBeenCalledTimes(2)
  })

  it('desabilitado, não responde', async () => {
    const onClick = vi.fn()
    render(
      <InlineButton disabled onClick={onClick}>
        Censo
      </InlineButton>,
    )
    await userEvent.click(screen.getByRole('button'))
    expect(onClick).not.toHaveBeenCalled()
  })

  it('repassa className e atributos', () => {
    render(
      <InlineButton className="minha-fonte" data-id="1">
        Censo
      </InlineButton>,
    )
    expect(screen.getByRole('button')).toHaveClass('bl-inline-button', 'minha-fonte')
    expect(screen.getByRole('button')).toHaveAttribute('data-id', '1')
  })

  it('abre um Popover e não tem violações', async () => {
    const { container } = render(
      <p>
        São 203 milhões de pessoas.{' '}
        <Popover.Root>
          <Popover.Trigger render={<InlineButton />}>Censo</Popover.Trigger>
          <Popover.Popup aria-label="Fonte">Contagem oficial.</Popover.Popup>
        </Popover.Root>
      </p>,
    )
    await expectNoA11yViolations(container)
    await userEvent.click(screen.getByRole('button', { name: 'Censo' }))
    expect(await screen.findByRole('dialog', { name: 'Fonte' })).toHaveTextContent('Contagem')
    expect(screen.getByRole('button', { name: 'Censo' })).toHaveAttribute('data-popup-open')
  })
})
