import { Accordion, Text } from 'baseline-ui'
import { LONG_PHRASE, LONG_WORD } from '../../test/long-content'

export default function AccordionStress() {
  return (
    <Accordion.Root multiple defaultValue={['frase', 'dado']}>
      {Object.entries({ frase: LONG_PHRASE, dado: LONG_WORD }).map(([id, texto]) => (
        <Accordion.Item key={id} value={id}>
          <Accordion.Header>
            <Accordion.Trigger>{texto}</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>
            <div style={{ padding: 'var(--bl-space-4)' }}>
              <Text>{LONG_WORD}</Text>
            </div>
          </Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  )
}
