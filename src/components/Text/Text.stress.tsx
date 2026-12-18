import { Text, type TextVariant } from 'baseline-ui'
import { LONG_PHRASE, LONG_WORD } from '../../test/long-content'

const variants: TextVariant[] = ['h1', 'h2', 'h3', 'h4', 'body-lg', 'body-md', 'muted-sm']

export default function TextStress() {
  return (
    <>
      {variants.map((variant) => (
        <Text key={variant} variant={variant} as="p">
          {LONG_PHRASE} {LONG_WORD}
        </Text>
      ))}
    </>
  )
}
