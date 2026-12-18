import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { expectNoA11yViolations } from '../../test/a11y'
import * as Field from '../Field/Field'
import * as Select from './Select'

const items = { a: 'Primeiro', b: 'Segundo', c: 'Terceiro' }

function Example(props: Partial<Select.SelectRootProps<string>>) {
  return (
    <Field.Root name="opcao">
      <Select.Root items={items} {...props}>
        <Select.Label>Opção</Select.Label>
        <Select.Trigger placeholder="Escolha" />
        <Select.Popup>
          {Object.entries(items).map(([value, label]) => (
            <Select.Item key={value} value={value} disabled={value === 'c'}>
              {label}
            </Select.Item>
          ))}
        </Select.Popup>
      </Select.Root>
    </Field.Root>
  )
}
const trigger = () => screen.getByRole('combobox', { name: 'Opção' })

describe('Select', () => {
  it('o rótulo dá o nome, e o espaço reservado aparece até escolher', async () => {
    render(<Example />)
    expect(trigger()).toHaveTextContent('Escolha')
    await userEvent.click(trigger())
    await userEvent.click(await screen.findByRole('option', { name: 'Segundo' }))
    expect(trigger()).toHaveTextContent('Segundo')
  })

  it('pelo teclado: abre, move e escolhe, e o foco volta ao campo', async () => {
    const onValueChange = vi.fn()
    render(<Example defaultValue="a" onValueChange={onValueChange} />)
    await userEvent.tab()
    expect(trigger()).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    const first = await screen.findByRole('option', { name: 'Primeiro' })
    await waitFor(() => expect(first).toHaveFocus())
    await userEvent.keyboard('{ArrowDown}{Enter}')
    await waitFor(() => expect(onValueChange).toHaveBeenCalledWith('b', expect.anything()))
    await waitFor(() => expect(trigger()).toHaveFocus())
  })

  it('Esc fecha sem mudar a escolha', async () => {
    render(<Example defaultValue="a" />)
    await userEvent.click(trigger())
    await screen.findByRole('listbox')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(trigger()).toHaveAttribute('aria-expanded', 'false'))
    expect(trigger()).toHaveTextContent('Primeiro')
  })

  it('a lista aberta não trava a rolagem da página', async () => {
    render(<Example defaultOpen />)
    await screen.findByRole('listbox')
    expect(getComputedStyle(document.documentElement).overflow).not.toBe('hidden')
    expect(getComputedStyle(document.body).overflow).not.toBe('hidden')
  })

  it('não tem violações, fechado e aberto', async () => {
    const { container } = render(<Example defaultValue="a" />)
    await expectNoA11yViolations(container)
    await userEvent.click(trigger())
    await expectNoA11yViolations(await screen.findByRole('listbox'))
  })
})
