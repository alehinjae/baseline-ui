<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# ButtonLink

Leva a outra página ou endereço, com a aparência de um botão.

## Quando usar

- Um link precisa do destaque de um botão, como “Ver planos” ou “Criar conta”.

## Quando não usar

| Situação                                                            | Em vez disso                                                                    |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| O clique faz algo na própria tela, como salvar ou abrir um diálogo. | Use [Button](./Button.md).                                                      |
| O link está no meio de um texto.                                    | Use um `<a>` comum.                                                             |
| O destino ainda não está disponível.                                | Use [Text](./Text.md) para explicar o motivo: link não tem estado desabilitado. |

## Obrigatório

- Passe `href`, ou um `render` com o link do seu roteador. Sem destino, ele não recebe foco.
- Com `render`, o elemento precisa gerar um `<a>` e repassar as props que recebe, como `<ButtonLink render={<Link href="/planos" />}>`.

## Recomendado

- Diga o destino no texto: “Ver planos”, e não “Clique aqui”.
- Use no máximo um `solid` por grupo de ações, somando Button e ButtonLink.

## Teclado

| Tecla | O que faz                                                  |
| ----- | ---------------------------------------------------------- |
| Enter | Segue o link. Espaço rola a página, como em qualquer link. |

## Exemplos

### Navegação com destaque

```tsx
import { ButtonLink, Stack } from 'baseline-ui'

export default function Navegacao() {
  return (
    <Stack direction="row" gap={2}>
      <ButtonLink href="/planos">Ver planos</ButtonLink>
      <ButtonLink href="/contato" variant="outline">
        Falar com a equipe
      </ButtonLink>
    </Stack>
  )
}
```

Arquivo: [`examples/ButtonLink/navegacao.tsx`](../../examples/ButtonLink/navegacao.tsx)

## Contrato técnico

**Tipo:** `single` — comportamento herdado de `@base-ui/react/use-render` (ver [ADR 0001](../decisions/0001-por-que-base-ui.md): Base UI cuida de teclado, foco e ARIA; o baseline-ui só adiciona tokens + CSS).

**Classe CSS:** `bl-button-link`

### Props

| Nome      | Valores                               | Default | Data-attribute    |
| --------- | ------------------------------------- | ------- | ----------------- |
| `variant` | `solid`, `outline`, `ghost`, `danger` | `solid` | `data-bl-variant` |
| `size`    | `sm`, `md`, `lg`                      | `md`    | `data-bl-size`    |

#### Quando usar cada `variant`

| Valor     | Quando usar                                                      |
| --------- | ---------------------------------------------------------------- |
| `solid`   | Destino principal da tela.                                       |
| `outline` | Destino secundário, ao lado do principal.                        |
| `ghost`   | Destino discreto.                                                |
| `danger`  | Evite: navegar não apaga nada. Existe por paridade com o Button. |

### Estados

- `hover`
- `pressed`
- `focus-visible`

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
