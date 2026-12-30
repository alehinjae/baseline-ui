import { Chat, type ChatMessage } from 'baseline-ui'

const mensagens: ChatMessage[] = [
  { id: 1, from: 'them', text: 'O cartão foi recusado. Pode me ajudar?' },
  { id: 2, from: 'me', text: 'Claro. Tente de novo por aqui: https://exemplo.com/pagar' },
  { id: 3, from: 'them', text: 'Funcionou, obrigado!' },
]

// sem onSend, o campo não aparece
export default function SoLeitura() {
  return (
    <Chat
      aria-label="Atendimento encerrado"
      role="region"
      style={{ width: '100%', maxWidth: 420 }}
      contactName="Rui"
      messages={mensagens}
    />
  )
}
