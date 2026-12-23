import { InlineButton, Text } from 'baseline-ui'
import { LONG_PHRASE, LONG_WORD } from '../../test/long-content'

export default function InlineButtonStress() {
  return (
    <>
      <Text>
        {LONG_PHRASE} <InlineButton>{LONG_WORD}</InlineButton> {LONG_PHRASE}
      </Text>
      <Text>
        {LONG_PHRASE}{' '}
        <InlineButton>
          <span data-one-line>Censo</span>
        </InlineButton>
      </Text>
    </>
  )
}
