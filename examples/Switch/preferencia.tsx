import { Field, Stack, Switch } from 'baseline-ui'

export default function Preferencia() {
  return (
    <Field.Root name="avisos">
      <Stack direction="row" align="center" justify="between">
        <Field.Label>Avisos por e-mail</Field.Label>
        <Switch.Root defaultChecked>
          <Switch.Thumb />
        </Switch.Root>
      </Stack>
      <Field.Description>Um resumo por dia, no máximo.</Field.Description>
    </Field.Root>
  )
}
