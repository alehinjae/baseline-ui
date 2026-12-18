import { Button, Stack, Text } from 'baseline-ui'
import { LONG_PHRASE, LONG_WORD } from '../../test/long-content'

export default function StackStress() {
  return (
    <Stack gap={5}>
      {/* dado de uma pessoa ao lado de uma ação: pede wrap */}
      <Stack direction="row" gap={3} align="center" justify="between" wrap>
        <Text>{LONG_WORD}</Text>
        <Button variant="outline">Remover</Button>
      </Stack>
      {/* sem wrap, a palavra curta não pode ser espremida pelo texto comprido */}
      <Stack direction="row" gap={3}>
        <Text data-one-line="">Situação</Text>
        <Text>
          {LONG_PHRASE}. {LONG_PHRASE}. {LONG_PHRASE}. {LONG_PHRASE}.
        </Text>
      </Stack>
      <Stack gap={2} align="start">
        <Text>{LONG_WORD}</Text>
      </Stack>
    </Stack>
  )
}
