import { Checkbox } from 'baseline-ui'
import { LONG_PHRASE, LONG_WORD } from '../../test/long-content'

export default function CheckboxStress() {
  return (
    <Checkbox defaultChecked>
      {LONG_PHRASE} {LONG_WORD}
    </Checkbox>
  )
}
