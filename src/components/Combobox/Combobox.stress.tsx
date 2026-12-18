import { Combobox, Field } from 'baseline-ui'
import { LONG_PHRASE, LONG_WORD } from '../../test/long-content'

const itens = [LONG_WORD, LONG_PHRASE, 'Outro']

export default function ComboboxStress() {
  return (
    <Field.Root>
      <Field.Label>{LONG_PHRASE}</Field.Label>
      <Combobox.Root items={itens} defaultOpen>
        <Combobox.Input placeholder={LONG_PHRASE} />
        <Combobox.Popup empty={LONG_PHRASE}>
          {(item: string) => (
            <Combobox.Item key={item} value={item} detail={LONG_PHRASE}>
              {item}
            </Combobox.Item>
          )}
        </Combobox.Popup>
      </Combobox.Root>
    </Field.Root>
  )
}
