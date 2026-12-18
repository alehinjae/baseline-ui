import { Field, NumberField, Stack } from 'baseline-ui'
import { LONG_PHRASE } from '../../test/long-content'

export default function NumberFieldStress() {
  return (
    <Stack>
      <Field.Root>
        <Field.Label>{LONG_PHRASE}</Field.Label>
        <NumberField.Root defaultValue={123456789012345}>
          <NumberField.Control prefix="R$" suffix="por mês" />
        </NumberField.Root>
      </Field.Root>
      <Field.Root>
        <Field.Label>Sem botões</Field.Label>
        <NumberField.Root>
          <NumberField.Control steppers={false} placeholder={LONG_PHRASE} />
        </NumberField.Root>
      </Field.Root>
    </Stack>
  )
}
