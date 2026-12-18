import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { expectNoA11yViolations } from '../../test/a11y'
import * as Field from '../Field/Field'
import * as NumberField from './NumberField'

function Example({
  root,
  control,
}: {
  root?: NumberField.NumberFieldRootProps
  control?: NumberField.NumberFieldControlProps
}) {
  return (
    <Field.Root>
      <Field.Label>Peso</Field.Label>
      <NumberField.Root locale="pt-BR" {...root}>
        <NumberField.Control {...control} />
      </NumberField.Root>
    </Field.Root>
  )
}
const input = () => screen.getByRole('textbox', { name: 'Peso' })

describe('NumberField', () => {
  it('Field.Label dá o nome, e os botões têm nome próprio', async () => {
    render(<Example root={{ defaultValue: 2, max: 3 }} />)
    await userEvent.click(screen.getByRole('button', { name: 'Aumentar' }))
    expect(input()).toHaveValue('3')
    expect(screen.getByRole('button', { name: 'Aumentar' })).toHaveAttribute('data-disabled')
    await userEvent.click(screen.getByRole('button', { name: 'Diminuir' }))
    expect(input()).toHaveValue('2')
  })

  it('aceita número digitado com ponto de milhar e formata ao sair', async () => {
    const onValueCommitted = vi.fn()
    render(<Example root={{ onValueCommitted }} />)
    await userEvent.type(input(), '1500')
    await userEvent.tab()
    expect(input()).toHaveValue('1.500')
    expect(onValueCommitted).toHaveBeenLastCalledWith(1500, expect.anything())
    await userEvent.clear(input())
    await userEvent.type(input(), '2.300')
    await userEvent.tab()
    expect(onValueCommitted).toHaveBeenLastCalledWith(2300, expect.anything())
  })

  it('apagar devolve null, e não zero', async () => {
    const onValueCommitted = vi.fn()
    render(<Example root={{ defaultValue: 5, onValueCommitted }} />)
    await userEvent.clear(input())
    await userEvent.tab()
    expect(onValueCommitted).toHaveBeenLastCalledWith(null, expect.anything())
  })

  it('sem botões, mostra as unidades', () => {
    render(<Example control={{ steppers: false, prefix: 'R$', suffix: 'kg' }} />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(screen.getByText('R$')).toBeInTheDocument()
    expect(screen.getByText('kg')).toBeInTheDocument()
  })

  it('não tem violações', async () => {
    const { container } = render(<Example />)
    await expectNoA11yViolations(container)
  })
})
