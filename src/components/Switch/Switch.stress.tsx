import { Field, Stack, Switch } from 'baseline-ui'
import { LONG_PHRASE } from '../../test/long-content'

export default function SwitchStress() {
  return (
    <Field.Root name="avisos">
      <Stack direction="row" gap={3} align="center" justify="between">
        <Field.Label>{LONG_PHRASE}</Field.Label>
        <Switch.Root>
          <Switch.Thumb />
        </Switch.Root>
      </Stack>
    </Field.Root>
  )
}
