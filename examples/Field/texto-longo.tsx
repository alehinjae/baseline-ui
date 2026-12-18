import { Field } from 'baseline-ui'

export default function TextoLongo() {
  return (
    <Field.Root name="observacoes">
      <Field.Label>Observações (opcional)</Field.Label>
      <Field.Control render={<textarea rows={4} />} />
    </Field.Root>
  )
}
