import { Button, Section, Text } from 'baseline-ui'
import { LONG_PHRASE, LONG_WORD } from '../../test/long-content'

export default function SectionStress() {
  return (
    <Section
      title={LONG_WORD}
      description={LONG_PHRASE}
      actions={<Button variant="outline">{LONG_PHRASE}</Button>}
    >
      <Text>{LONG_WORD}</Text>
    </Section>
  )
}
