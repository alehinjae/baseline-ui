import { useState } from 'react'
import { Chat, Text, type ChatMessage } from 'baseline-ui'

const inicio: ChatMessage[] = [
  {
    id: 1,
    from: 'them',
    text: 'Oi! O seu pedido saiu para entrega.',
    sentAt: '2026-01-05T13:02:00Z',
  },
  { id: 2, from: 'me', text: 'Que bom!', sentAt: '2026-01-05T13:04:00Z' },
  { id: 3, from: 'me', text: 'A que horas chega?', sentAt: '2026-01-05T13:04:00Z' },
]

export default function Conversa() {
  const [mensagens, setMensagens] = useState(inicio)
  const [digitando, setDigitando] = useState(false)

  function enviar(texto: string) {
    setMensagens((atuais) => [
      ...atuais,
      { id: crypto.randomUUID(), from: 'me', text: texto, sentAt: new Date() },
    ])
    setDigitando(true)
    // aqui entra a chamada ao seu servidor; a resposta e o fim do “digitando” chegam juntos
    setTimeout(() => {
      setDigitando(false)
      setMensagens((atuais) => [
        ...atuais,
        {
          id: crypto.randomUUID(),
          from: 'them',
          text: 'Vou conferir e já aviso.',
          sentAt: new Date(),
        },
      ])
    }, 1500)
  }

  return (
    <Chat
      style={{ height: 420, width: '100%', maxWidth: 420 }}
      header={
        <Text variant="h4" as="h2">
          Ana, da loja
        </Text>
      }
      contactName="Ana"
      messages={mensagens}
      typing={digitando}
      onSend={enviar}
    />
  )
}
