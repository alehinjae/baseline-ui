import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { expectNoA11yViolations } from '../../test/a11y'
import * as Field from '../Field/Field'
import * as Combobox from './Combobox'

function Example({ empty }: { empty?: string }) {
  return (
    <Field.Root>
      <Field.Label>Cor</Field.Label>
      <Combobox.Root items={['Azul', 'Amarelo', 'Verde']}>
        <Combobox.Input icon={<svg />} placeholder="Digite" size="lg" />
        <Combobox.Popup empty={empty}>
          {(item: string) => (
            <Combobox.Item key={item} value={item} detail="cor">
              {item}
            </Combobox.Item>
          )}
        </Combobox.Popup>
      </Combobox.Root>
    </Field.Root>
  )
}
const input = () => screen.getByRole('combobox', { name: 'Cor' })

describe('Combobox', () => {
  it('Field.Label dá o nome ao campo', () => {
    render(<Example />)
    expect(input()).toBeInstanceOf(HTMLInputElement)
  })

  it('digitar filtra, e seta com Enter escolhe', async () => {
    render(<Example />)
    await userEvent.type(input(), 'a')
    expect(await screen.findAllByRole('option')).toHaveLength(2)
    await userEvent.keyboard('{ArrowDown}{Enter}')
    await waitFor(() => expect(input()).toHaveValue('Azul'))
    expect(input()).toHaveFocus()
  })

  it('sem resultado, mostra o texto de vazio; sem texto, esconde a caixa', async () => {
    const { rerender } = render(<Example empty="Nenhuma cor." />)
    await userEvent.type(input(), 'xyz')
    expect(await screen.findByText('Nenhuma cor.')).toBeInTheDocument()
    const popup = document.querySelector('.bl-combobox-popup')
    expect(popup).toHaveAttribute('data-empty')
    expect(popup).not.toHaveAttribute('data-bl-hide-empty')
    rerender(<Example />)
    expect(document.querySelector('.bl-combobox-popup')).toHaveAttribute('data-bl-hide-empty')
  })

  it('não tem violações, fechado e aberto', async () => {
    const { container } = render(<Example />)
    await expectNoA11yViolations(container)
    await userEvent.type(input(), 'a')
    await expectNoA11yViolations(await screen.findByRole('listbox'))
  })
})
