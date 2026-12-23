<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# Popover

Balão com uma explicação ou detalhe, preso a quem o abriu.

## Quando usar

- Explicar um termo ou um cálculo sem ocupar a tela.
- Mostrar um detalhe que nem todo mundo precisa ver.

## Quando não usar

| Situação                                    | Em vez disso                                      |
| ------------------------------------------- | ------------------------------------------------- |
| A pessoa precisa da informação para seguir. | Escreva na tela, com Text ou [Alert](./Alert.md). |
| É uma escolha numa lista.                   | Use [Select](./Select.md).                        |
| É uma tarefa com várias etapas.             | Use [Dialog](./Dialog.md) ou Drawer.              |

## Obrigatório

- Dê nome ao balão, com `Popover.Title` ou `aria-label` no `Popup`.
- O gatilho é um botão com texto ou `aria-label`: passe `render={<Button />}` ou, no meio de uma frase, `render={<InlineButton />}`.

## Recomendado

- Para uma explicação curta, use `openOnHover`: abre com o cursor e, no celular, com o toque. Uma dica que só aparece com o cursor não existe no celular.
- Use no máximo duas frases.

## Teclado

| Tecla           | O que faz                          |
| --------------- | ---------------------------------- |
| Enter ou Espaço | No gatilho, abre ou fecha o balão. |
| Esc             | Fecha e devolve o foco ao gatilho. |

## Exemplos

### Explicar um número

```tsx
import { Button, Popover, Stack, Text } from 'baseline-ui'

export default function Explicacao() {
  return (
    <Stack direction="row" gap={2} align="center">
      <Text>Prazo estimado: 3 a 5 dias</Text>
      <Popover.Root>
        <Popover.Trigger openOnHover render={<Button variant="ghost" size="sm" />}>
          Como calculamos
        </Popover.Trigger>
        <Popover.Popup>
          <Popover.Title>Prazo estimado</Popover.Title>
          <Popover.Description>
            É a média dos últimos 30 pedidos para a mesma região.
          </Popover.Description>
        </Popover.Popup>
      </Popover.Root>
    </Stack>
  )
}
```

Arquivo: [`examples/Popover/explicacao.tsx`](../../examples/Popover/explicacao.tsx)

## Contrato técnico

**Tipo:** `compound` — comportamento herdado de `@base-ui/react/popover` (ver [ADR 0001](../decisions/0001-por-que-base-ui.md): Base UI cuida de teclado, foco e ARIA; o baseline-ui só adiciona tokens + CSS).

### Partes

| Parte         | Estilizada pelo baseline-ui       | Classe CSS               |
| ------------- | --------------------------------- | ------------------------ |
| `Root`        | não (reexportado puro do Base UI) | —                        |
| `Trigger`     | não (reexportado puro do Base UI) | —                        |
| `Close`       | não (reexportado puro do Base UI) | —                        |
| `Popup`       | sim                               | `bl-popover-popup`       |
| `Title`       | sim                               | `bl-popover-title`       |
| `Description` | sim                               | `bl-popover-description` |

### Estados

- `open`
- `starting-style`
- `ending-style`

### Tokens consumidos

| Token                  | Origem                                              |
| ---------------------- | --------------------------------------------------- |
| `layer.popup`          | `tokens/primitives.json`                            |
| `size.panel`           | `tokens/primitives.json`                            |
| `space.3`              | `tokens/primitives.json`                            |
| `space.4`              | `tokens/primitives.json`                            |
| `font.sans`            | `tokens/primitives.json`                            |
| `font-size.md`         | `tokens/primitives.json`                            |
| `line-height.normal`   | `tokens/primitives.json`                            |
| `radius.md`            | `tokens/primitives.json`                            |
| `shadow.popup`         | `tokens/primitives.json`                            |
| `duration.fast`        | `tokens/primitives.json`                            |
| `easing.standard`      | `tokens/primitives.json`                            |
| `space.1`              | `tokens/primitives.json`                            |
| `font-weight.semibold` | `tokens/primitives.json`                            |
| `color.text`           | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.bg`             | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.border`         | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.text-muted`     | `tokens/semantic.light.json (e semantic.dark.json)` |
