import { Badge, Stack, Text } from 'baseline-ui'
import { LONG_PHRASE } from '../../test/long-content'

// Badge é etiqueta curta: só recebe rótulo nosso, nunca dado de uma pessoa.
export default function BadgeStress() {
  return (
    <Stack gap={4} align="start">
      <Badge>{LONG_PHRASE}</Badge>
      <Stack direction="row" gap={2} align="center">
        <Text>{LONG_PHRASE}</Text>
        <Badge data-one-line="">Em andamento</Badge>
      </Stack>
    </Stack>
  )
}
