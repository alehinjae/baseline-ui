import { Button, Spinner, Stack, Text } from 'baseline-ui'
import { LONG_PHRASE } from '../../test/long-content'

export default function SpinnerStress() {
  return (
    <Stack gap={4} align="start">
      <Button>
        <Spinner size="sm" aria-hidden="true" />
        {LONG_PHRASE}
      </Button>
      <Stack direction="row" gap={2} align="center">
        <Spinner aria-hidden="true" />
        <Text>{LONG_PHRASE}</Text>
      </Stack>
    </Stack>
  )
}
