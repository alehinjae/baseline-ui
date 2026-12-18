import { Alert } from 'baseline-ui'
import { LONG_PHRASE, LONG_WORD } from '../../test/long-content'

export default function AlertStress() {
  return (
    <Alert variant="danger" title={LONG_WORD}>
      {LONG_PHRASE} {LONG_WORD}
    </Alert>
  )
}
