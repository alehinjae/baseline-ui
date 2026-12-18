import { PanelLayout, Text } from 'baseline-ui'
import { LONG_PHRASE, LONG_WORD } from '../../test/long-content'

export default function PanelLayoutStress() {
  return (
    <PanelLayout panelLabel="Resumo" side="end" panel={<Text>{LONG_WORD}</Text>}>
      <Text>
        {LONG_PHRASE} {LONG_WORD}
      </Text>
    </PanelLayout>
  )
}
