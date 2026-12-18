import { Field, NumberField } from 'baseline-ui'

export default function Quantidade() {
  return (
    <Field.Root>
      <Field.Label>Convidados</Field.Label>
      <NumberField.Root defaultValue={2} min={1} max={12}>
        <NumberField.Control />
      </NumberField.Root>
      <Field.Description>De 1 a 12 pessoas.</Field.Description>
    </Field.Root>
  )
}
