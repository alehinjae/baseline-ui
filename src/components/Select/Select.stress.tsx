import { Field, Select } from 'baseline-ui'
import { LONG_PHRASE, LONG_WORD } from '../../test/long-content'

const itens = { pessoa: LONG_WORD, frase: LONG_PHRASE, curto: 'Outro' }

export default function SelectStress() {
  return (
    <Field.Root>
      <Select.Root items={itens} defaultValue="pessoa" defaultOpen>
        <Select.Label>{LONG_PHRASE}</Select.Label>
        <Select.Trigger />
        <Select.Popup>
          {Object.entries(itens).map(([valor, texto]) => (
            <Select.Item key={valor} value={valor}>
              {texto}
            </Select.Item>
          ))}
        </Select.Popup>
      </Select.Root>
    </Field.Root>
  )
}
