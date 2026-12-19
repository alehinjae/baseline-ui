import { Field, NumberField } from 'baseline-ui'

export default function Orcamento() {
  return (
    <Field.Root>
      <Field.Label>Orçamento máximo</Field.Label>
      <NumberField.Root locale="pt-BR" min={0} step={100}>
        <NumberField.Control steppers={false} prefix="R$" placeholder="Sem limite" />
      </NumberField.Root>
    </Field.Root>
  )
}
