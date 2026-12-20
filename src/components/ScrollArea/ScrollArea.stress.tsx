import { ScrollArea, Stack, Text } from 'baseline-ui'
import { LONG_PHRASE, LONG_WORD } from '../../test/long-content'

// conteúdo que não cabe nem na altura nem na largura: só a altura rola
export default function ScrollAreaStress() {
  return (
    <ScrollArea aria-label={LONG_PHRASE} role="region" style={{ maxHeight: 160 }}>
      <Stack gap={2}>
        {Array.from({ length: 8 }, (_, i) => (
          <Text key={i}>{i % 2 ? LONG_WORD : LONG_PHRASE}</Text>
        ))}
      </Stack>
    </ScrollArea>
  )
}
