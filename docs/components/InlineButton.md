<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# InlineButton

Botão com cara de texto, para o meio de uma frase.

## Quando usar

- Mostrar a fonte de um dado, ou explicar um termo, sem afastar as linhas do texto.
- O botão é um apoio: a pessoa entende a frase sem tocar nele.

## Quando não usar

| Situação                                                | Em vez disso                                                        |
| ------------------------------------------------------- | ------------------------------------------------------------------- |
| É uma ação da tela, como salvar ou abrir um formulário. | Use [Button](./Button.md).                                          |
| O clique leva a outra página ou endereço.               | Use `<a>`, ou [ButtonLink](./ButtonLink.md) para dar cara de botão. |
| O texto só marca um estado, e não abre nada.            | Use [Badge](./Badge.md).                                            |

## Obrigatório

- Use só no meio de uma frase ou ao lado de um título. A área do toque tem 24px de altura, menos que os 44px dos outros botões.
- Se o texto for uma sigla ou só o nome da fonte, explique em `aria-label`, com o texto da tela dentro dele, como “Fonte: Censo”.

## Recomendado

- Para abrir um balão, passe para o gatilho: `<Popover.Trigger render={<InlineButton />}>`.
- Use de uma a quatro palavras.

## Teclado

| Tecla           | O que faz       |
| --------------- | --------------- |
| Enter ou Espaço | Aciona o botão. |

## Exemplos

### Fonte de um dado

```tsx
import { InlineButton, Popover, Text } from 'baseline-ui'

export default function FonteDoDado() {
  return (
    <Text>
      As entregas no prazo subiram para 94% em novembro.{' '}
      <Popover.Root>
        <Popover.Trigger render={<InlineButton aria-label="Fonte: Relatório mensal" />}>
          Relatório mensal
        </Popover.Trigger>
        <Popover.Popup>
          <Popover.Title>Relatório mensal</Popover.Title>
          <Popover.Description>
            Conta os pedidos entregues até a data prometida, de 1 a 30 de novembro.
          </Popover.Description>
        </Popover.Popup>
      </Popover.Root>
    </Text>
  )
}
```

Arquivo: [`examples/InlineButton/fonte-do-dado.tsx`](../../examples/InlineButton/fonte-do-dado.tsx)

## Contrato técnico

**Tipo:** `single` — comportamento herdado de `@base-ui/react/button` (ver [ADR 0001](../decisions/0001-por-que-base-ui.md): Base UI cuida de teclado, foco e ARIA; o baseline-ui só adiciona tokens + CSS).

**Classe CSS:** `bl-inline-button`

### Estados

- `hover`
- `pressed`
- `focus-visible`
- `disabled`
- `open`

### Tokens consumidos

| Token                 | Origem                                              |
| --------------------- | --------------------------------------------------- |
| `font-size.xs`        | `tokens/primitives.json`                            |
| `font-weight.regular` | `tokens/primitives.json`                            |
| `space.1`             | `tokens/primitives.json`                            |
| `radius.sm`           | `tokens/primitives.json`                            |
| `duration.fast`       | `tokens/primitives.json`                            |
| `easing.standard`     | `tokens/primitives.json`                            |
| `focus-ring.width`    | `tokens/primitives.json`                            |
| `focus-ring.offset`   | `tokens/primitives.json`                            |
| `color.text-muted`    | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.accent`        | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.text`          | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.border`        | `tokens/semantic.light.json (e semantic.dark.json)` |
