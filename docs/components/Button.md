<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# Button

Dispara uma ação na própria tela: salvar, enviar, abrir um diálogo.

## Quando usar

- A pessoa confirma, envia, cria, remove ou abre algo.

## Quando não usar

| Situação                                     | Em vez disso                           |
| -------------------------------------------- | -------------------------------------- |
| O clique leva a outra página ou endereço.    | Use [ButtonLink](./ButtonLink.md).     |
| A escolha liga ou desliga algo na hora.      | Use [Switch](./Switch.md).             |
| A pessoa alterna entre seções da mesma tela. | Use [Tabs](./Tabs.md).                 |
| Fica no meio de uma frase.                   | Use [InlineButton](./InlineButton.md). |

## Obrigatório

- Dentro de um formulário, o botão de envio precisa de `type="submit"`. O padrão é `type="button"`, que não envia nada.
- Não renderize um link pelo Button (`render={<a />}`): o `<a>` recebe atributos de botão e pode ser anunciado como botão. Use ButtonLink.
- Botão só com ícone precisa de `aria-label`.

## Recomendado

- Use no máximo um `solid` por grupo de ações.
- Escreva o rótulo você mesmo, sem incluir e-mail ou link: o botão não quebra uma palavra longa, e ela passaria da tela.
- Comece o texto com o verbo da ação: “Salvar rascunho”, e não “OK”.
- Enquanto a ação roda, use `disabled` com `focusableWhenDisabled`, para o foco não se perder.

## Teclado

| Tecla           | O que faz       |
| --------------- | --------------- |
| Enter ou Espaço | Aciona o botão. |

## Exemplos

### Grupo de ações

```tsx
import { Button, Stack } from 'baseline-ui'

export default function Acoes() {
  return (
    <Stack direction="row" gap={2} justify="end">
      <Button variant="ghost">Cancelar</Button>
      <Button variant="outline">Salvar rascunho</Button>
      <Button>Publicar</Button>
    </Stack>
  )
}
```

Arquivo: [`examples/Button/acoes.tsx`](../../examples/Button/acoes.tsx)

### Ação em andamento

```tsx
import { useState } from 'react'
import { Button, Spinner } from 'baseline-ui'

export default function Enviando() {
  const [enviando, setEnviando] = useState(false)

  return (
    // focusableWhenDisabled mantém o foco no botão enquanto ele está ocupado
    <Button disabled={enviando} focusableWhenDisabled onClick={() => setEnviando(true)}>
      {/* o texto já diz o que acontece: o Spinner fica só visual */}
      {enviando && <Spinner size="sm" aria-hidden="true" />}
      {enviando ? 'Enviando…' : 'Enviar'}
    </Button>
  )
}
```

Arquivo: [`examples/Button/enviando.tsx`](../../examples/Button/enviando.tsx)

## Contrato técnico

**Tipo:** `single` — comportamento herdado de `@base-ui/react/button` (ver [ADR 0001](../decisions/0001-por-que-base-ui.md): Base UI cuida de teclado, foco e ARIA; o baseline-ui só adiciona tokens + CSS).

**Classe CSS:** `bl-button`

### Props

| Nome      | Valores                               | Default | Data-attribute    |
| --------- | ------------------------------------- | ------- | ----------------- |
| `variant` | `solid`, `outline`, `ghost`, `danger` | `solid` | `data-bl-variant` |
| `size`    | `sm`, `md`, `lg`                      | `md`    | `data-bl-size`    |

#### Quando usar cada `variant`

| Valor     | Quando usar                              |
| --------- | ---------------------------------------- |
| `solid`   | Ação principal da tela ou do grupo.      |
| `outline` | Ação secundária, ao lado da principal.   |
| `ghost`   | Ação discreta, como cancelar ou fechar.  |
| `danger`  | Ação que apaga ou é difícil de desfazer. |

### Estados

- `hover`
- `pressed`
- `focus-visible`
- `disabled`

### Tokens consumidos

| Token                 | Origem                                              |
| --------------------- | --------------------------------------------------- |
| `color.accent`        | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.accent-text`   | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.text`          | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.border-strong` | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.bg-subtle`     | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.danger`        | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.danger-text`   | `tokens/semantic.light.json (e semantic.dark.json)` |
| `space.1`             | `tokens/primitives.json`                            |
| `space.2`             | `tokens/primitives.json`                            |
| `space.3`             | `tokens/primitives.json`                            |
| `space.4`             | `tokens/primitives.json`                            |
| `space.5`             | `tokens/primitives.json`                            |
| `radius.md`           | `tokens/primitives.json`                            |
| `font.sans`           | `tokens/primitives.json`                            |
| `font-size.sm`        | `tokens/primitives.json`                            |
| `font-size.md`        | `tokens/primitives.json`                            |
| `font-size.lg`        | `tokens/primitives.json`                            |
| `font-weight.medium`  | `tokens/primitives.json`                            |
| `focus-ring.width`    | `tokens/primitives.json`                            |
| `focus-ring.offset`   | `tokens/primitives.json`                            |
| `duration.fast`       | `tokens/primitives.json`                            |
| `easing.standard`     | `tokens/primitives.json`                            |
| `size.control-sm`     | `tokens/primitives.json`                            |
| `size.control-md`     | `tokens/primitives.json`                            |
| `size.control-lg`     | `tokens/primitives.json`                            |
