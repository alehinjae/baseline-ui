<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# Chat

Conversa entre duas pessoas, com o campo de escrever. Mensagens seguidas da mesma pessoa se juntam, e a enviada sai do campo.

## Quando usar

- Atendimento, suporte ou conversa entre duas pessoas.
- Conversa com um assistente que responde em texto curto.

## Quando não usar

| Situação                                                                          | Em vez disso                                             |
| --------------------------------------------------------------------------------- | -------------------------------------------------------- |
| É um histórico de eventos, sem conversa.                                          | Use [ScrollArea](./ScrollArea.md), com uma lista dentro. |
| É um comentário ou uma observação num formulário.                                 | Use [Field](./Field.md), com `<textarea>`.               |
| São mais de duas pessoas, ou as mensagens têm imagem, arquivo ou texto formatado. | Ainda não há componente para isso: peça no baseline-ui.  |

## Obrigatório

- Dê a altura na caixa de fora, por `className` ou `style`: `height` para ocupar um espaço fixo, `max-height` para crescer até um limite.
- Quem guarda as mensagens é a sua tela. Ao receber `onSend`, ponha a mensagem na lista na hora, sem esperar o servidor.
- O `id` de uma mensagem não muda, nem quando o servidor confirma o envio. Com outro `id`, ela sai e entra de novo.
- Passe em `contactName` o nome da pessoa ou do assistente: o leitor de tela diz de quem é cada mensagem.

## Recomendado

- Quando a resposta chegar, tire `typing` junto com a mensagem nova, na mesma atualização: o balão que digitava vira a resposta.
- Se o envio falhar, avise fora da conversa, com Alert, e diga como tentar de novo.
- Passe em `sentAt` quando cada mensagem foi enviada: a hora aparece no balão, e o dia, quando muda. Sem ele, nada aparece.
- Escreva endereços completos, com `https://`: eles viram link, que abre em outra aba. Sem isso, o endereço fica como texto.

## Teclado

| Tecla                                  | O que faz                                                            |
| -------------------------------------- | -------------------------------------------------------------------- |
| Enter                                  | No campo, envia a mensagem. O foco continua no campo.                |
| Tab                                    | Passa pela conversa, pelos links, pelo campo e pelo botão de enviar. |
| ↑ e ↓, Page Up e Page Down, Home e End | Com o foco na conversa, rolam as mensagens.                          |

## Exemplos

### Conversa com resposta

```tsx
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
```

Arquivo: [`examples/Chat/conversa.tsx`](../../examples/Chat/conversa.tsx)

### Só para ler

```tsx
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
```

Arquivo: [`examples/Chat/so-leitura.tsx`](../../examples/Chat/so-leitura.tsx)

## Contrato técnico

**Tipo:** `single` — componente puro, sem motor headless (não há comportamento interativo a herdar).

**Classe CSS:** `bl-chat`

### Props

| Nome     | Valores         | Default | Data-attribute |
| -------- | --------------- | ------- | -------------- |
| `typing` | `false`, `true` | `false` | `undefined`    |

#### Quando usar cada `typing`

| Valor   | Quando usar                                               |
| ------- | --------------------------------------------------------- |
| `false` | Ninguém está escrevendo.                                  |
| `true`  | Mostra um balão com três pontos e avisa o leitor de tela. |

### Estados

- `typing`
- `focus-visible`

### Tokens consumidos

| Token                 | Origem                                              |
| --------------------- | --------------------------------------------------- |
| `color.border`        | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.bg-subtle`     | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.bg`            | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.text`          | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.text-muted`    | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.border-strong` | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.accent`        | `tokens/semantic.light.json (e semantic.dark.json)` |
| `size.control-lg`     | `tokens/primitives.json`                            |
| `radius.lg`           | `tokens/primitives.json`                            |
| `font.sans`           | `tokens/primitives.json`                            |
| `font-size.md`        | `tokens/primitives.json`                            |
| `line-height.normal`  | `tokens/primitives.json`                            |
| `space.3`             | `tokens/primitives.json`                            |
| `space.5`             | `tokens/primitives.json`                            |
| `space.4`             | `tokens/primitives.json`                            |
| `focus-ring.width`    | `tokens/primitives.json`                            |
| `space.2`             | `tokens/primitives.json`                            |
| `space.1`             | `tokens/primitives.json`                            |
| `radius.full`         | `tokens/primitives.json`                            |
| `size.icon-md`        | `tokens/primitives.json`                            |
| `size.control-touch`  | `tokens/primitives.json`                            |
| `font-size.lg`        | `tokens/primitives.json`                            |
| `font-size.xs`        | `tokens/primitives.json`                            |
| `radius.sm`           | `tokens/primitives.json`                            |
