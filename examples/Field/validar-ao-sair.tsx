import { Field } from 'baseline-ui'

export default function ValidarAoSair() {
  return (
    <Field.Root name="site" validationMode="onBlur">
      <Field.Label>Site</Field.Label>
      <Field.Control type="url" placeholder="https://exemplo.com" />
      <Field.Error match="typeMismatch">Comece o endereço com https://</Field.Error>
    </Field.Root>
  )
}
