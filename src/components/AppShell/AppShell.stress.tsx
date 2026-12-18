import { AppShell, Text } from 'baseline-ui'
import { LONG_PHRASE, LONG_WORD } from '../../test/long-content'

export default function AppShellStress() {
  return (
    <AppShell header={<Text>{LONG_WORD}</Text>} footer={<Text>{LONG_PHRASE}</Text>}>
      <Text>{LONG_WORD}</Text>
    </AppShell>
  )
}
