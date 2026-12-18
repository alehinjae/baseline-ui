import { Progress, Stack, Text } from 'baseline-ui'
import { LONG_WORD } from '../../test/long-content'

export default function ProgressStress() {
  return (
    <Stack gap={4}>
      <Progress.Root value={60}>
        <Progress.Label render={<Text as="span">Enviando {LONG_WORD}</Text>} />
        <Progress.Track>
          <Progress.Indicator />
        </Progress.Track>
      </Progress.Root>
      <Progress.Root value={null} aria-label="Preparando" getAriaValueText={() => 'Preparando'}>
        <Progress.Track>
          <Progress.Indicator />
        </Progress.Track>
      </Progress.Root>
    </Stack>
  )
}
