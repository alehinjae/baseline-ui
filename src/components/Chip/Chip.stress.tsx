import { Chip, Stack } from 'baseline-ui'
import { LONG_PHRASE, LONG_WORD } from '../../test/long-content'

export default function ChipStress() {
  return (
    <Stack direction="row" gap={2} wrap>
      <Chip onRemove={() => {}}>{LONG_WORD}</Chip>
      <Chip onRemove={() => {}}>{LONG_PHRASE}</Chip>
      <Chip onRemove={() => {}}>
        <span data-one-line>SP</span>
      </Chip>
    </Stack>
  )
}
