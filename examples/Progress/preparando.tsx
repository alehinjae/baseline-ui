import { Progress, Stack, Text } from 'baseline-ui'

export default function Preparando() {
  return (
    // null = ainda não dá para medir; passe o número assim que souber o total
    <Progress.Root value={null} getAriaValueText={() => 'Calculando o total'}>
      <Stack gap={2}>
        <Progress.Label>
          <Text as="span">Preparando o envio…</Text>
        </Progress.Label>
        <Progress.Track>
          <Progress.Indicator />
        </Progress.Track>
      </Stack>
    </Progress.Root>
  )
}
