import { Card, Stack, Text } from 'baseline-ui'
import { LONG_PHRASE, LONG_WORD } from '../../test/long-content'

export default function CardStress() {
  return (
    <Stack gap={4}>
      <Card>
        <Text variant="h3">{LONG_WORD}</Text>
        <Text>{LONG_PHRASE}</Text>
      </Card>
      <a href="#destino" style={{ color: 'inherit', textDecoration: 'none' }}>
        <Card interactive>
          <Text>{LONG_WORD}</Text>
        </Card>
      </a>
    </Stack>
  )
}
