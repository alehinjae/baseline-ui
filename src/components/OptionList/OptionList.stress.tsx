import { OptionList } from 'baseline-ui'
import { LONG_PHRASE, LONG_WORD } from '../../test/long-content'

export default function OptionListStress() {
  return (
    <OptionList.Root aria-label="Opções">
      <OptionList.Item selected>{LONG_WORD}</OptionList.Item>
      <OptionList.Item>{LONG_PHRASE}</OptionList.Item>
      <OptionList.Item>
        <span data-one-line>Não</span>
      </OptionList.Item>
    </OptionList.Root>
  )
}
