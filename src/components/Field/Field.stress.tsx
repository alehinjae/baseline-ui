import { Field, Stack } from 'baseline-ui'
import { LONG_PHRASE, LONG_WORD } from '../../test/long-content'

export default function FieldStress() {
  return (
    <Stack gap={4}>
      <Field.Root name="email" invalid>
        <Field.Label>{LONG_PHRASE}</Field.Label>
        <Field.Control defaultValue={LONG_WORD} />
        <Field.Description>Última conta usada: {LONG_WORD}</Field.Description>
        <Field.Error match>Já existe uma conta com {LONG_WORD}</Field.Error>
      </Field.Root>
      <Field.Root name="observacoes">
        <Field.Label>{LONG_WORD}</Field.Label>
        <Field.Control render={<textarea rows={4} />} defaultValue={LONG_WORD} />
      </Field.Root>
    </Stack>
  )
}
