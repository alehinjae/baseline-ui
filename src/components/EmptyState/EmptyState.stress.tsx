import { Button, EmptyState } from 'baseline-ui'
import { LONG_PHRASE, LONG_WORD } from '../../test/long-content'

export default function EmptyStateStress() {
  return (
    <EmptyState title={LONG_WORD} action={<Button>{LONG_PHRASE}</Button>}>
      {LONG_PHRASE} {LONG_WORD}
    </EmptyState>
  )
}
