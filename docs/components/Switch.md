<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# Switch

Liga ou desliga uma configuração, com efeito imediato.

## Quando usar

- A mudança vale na hora, sem botão de salvar.

## Quando não usar

| Situação                                                           | Em vez disso                                                    |
| ------------------------------------------------------------------ | --------------------------------------------------------------- |
| A pessoa escolhe entre duas opções que não são ligado e desligado. | Dê nome às duas opções. Switch só comunica ligado ou desligado. |
| A pessoa dispara uma ação, como sincronizar agora.                 | Use [Button](./Button.md).                                      |

## Obrigatório

- Dê um nome ao Switch: coloque-o num `Field.Root` com `Field.Label`, ou passe `aria-label`.
- Inclua sempre `Switch.Thumb` dentro de `Switch.Root`.

## Recomendado

- Escreva o rótulo como a coisa ligada (“Avisos por e-mail”) e não mude o texto conforme o estado.
- Reserve 44×44 px no layout: a área de toque é maior que o trilho visível, de 36×20.

## Teclado

| Tecla           | O que faz                         |
| --------------- | --------------------------------- |
| Espaço ou Enter | Alterna entre ligado e desligado. |

## Exemplos

### Preferência com rótulo e ajuda

```tsx
import { Field, Stack, Switch } from 'baseline-ui'

export default function Preferencia() {
  return (
    <Field.Root name="avisos">
      <Stack direction="row" align="center" justify="between">
        <Field.Label>Avisos por e-mail</Field.Label>
        <Switch.Root defaultChecked>
          <Switch.Thumb />
        </Switch.Root>
      </Stack>
      <Field.Description>Um resumo por dia, no máximo.</Field.Description>
    </Field.Root>
  )
}
```

Arquivo: [`examples/Switch/preferencia.tsx`](../../examples/Switch/preferencia.tsx)

## Contrato técnico

**Tipo:** `compound` — comportamento herdado de `@base-ui/react/switch` (ver [ADR 0001](../decisions/0001-por-que-base-ui.md): Base UI cuida de teclado, foco e ARIA; o baseline-ui só adiciona tokens + CSS).

### Partes

| Parte   | Estilizada pelo baseline-ui | Classe CSS        |
| ------- | --------------------------- | ----------------- |
| `Root`  | sim                         | `bl-switch`       |
| `Thumb` | sim                         | `bl-switch-thumb` |

### Estados

- `checked`
- `unchecked`
- `pressed`
- `focus-visible`
- `disabled`

### Tokens consumidos

| Token                 | Origem                                              |
| --------------------- | --------------------------------------------------- |
| `color.border-strong` | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.accent`        | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.bg`            | `tokens/semantic.light.json (e semantic.dark.json)` |
| `space.4`             | `tokens/primitives.json`                            |
| `radius.full`         | `tokens/primitives.json`                            |
| `focus-ring.width`    | `tokens/primitives.json`                            |
| `focus-ring.offset`   | `tokens/primitives.json`                            |
| `size.control-touch`  | `tokens/primitives.json`                            |
| `duration.base`       | `tokens/primitives.json`                            |
| `easing.standard`     | `tokens/primitives.json`                            |
