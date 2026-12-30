import { Chat, Text } from 'baseline-ui'
import { LONG_PHRASE, LONG_WORD } from '../../test/long-content'

// mensagem sem ponto de quebra, nome comprido no topo, campo com rótulo longo
export default function ChatStress() {
  return (
    <Chat
      style={{ height: 480 }}
      header={
        <Text variant="h4" as="h2">
          {LONG_WORD}
        </Text>
      }
      contactName={LONG_PHRASE}
      inputLabel={LONG_PHRASE}
      messages={[
        { id: 1, from: 'them', text: LONG_WORD },
        { id: 2, from: 'them', text: 'Ok' },
        { id: 3, from: 'me', text: LONG_PHRASE },
        { id: 4, from: 'me', text: LONG_WORD, sentAt: '2026-01-05T12:00:00Z' },
        { id: 5, from: 'me', text: `https://exemplo.com/${LONG_WORD}` },
      ]}
      typing
      onSend={() => {}}
    />
  )
}
