<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# Progress

Mostra quanto de uma tarefa já foi feito.

## Quando usar

- Dá para medir o andamento: envio de arquivos, importação, uso de um limite.
- O total ainda está sendo calculado e logo haverá um número: passe `value={null}` até lá.

## Quando não usar

| Situação                             | Em vez disso                 |
| ------------------------------------ | ---------------------------- |
| Nunca haverá um número para mostrar. | Use [Spinner](./Spinner.md). |

## Obrigatório

- Com `value={null}`, passe `getAriaValueText` com um texto no idioma da página: o padrão é anunciado em inglês.
- Dê um nome à barra, com `Progress.Label` ou `aria-label` no `Root`.

## Recomendado

- `Label` e `Value` não têm estilo: use Text junto, como no exemplo.
- Diga o resultado em texto também. A cor da variante, sozinha, não basta.

## Exemplos

### Envio com rótulo e porcentagem

```tsx
import { Progress, Stack, Text } from 'baseline-ui'

export default function EnvioDeArquivos() {
  return (
    <Progress.Root value={60}>
      <Stack gap={2}>
        <Stack direction="row" justify="between" align="baseline">
          <Progress.Label>
            <Text as="span">Enviando arquivos</Text>
          </Progress.Label>
          <Text as="span" variant="muted-md">
            <Progress.Value />
          </Text>
        </Stack>
        <Progress.Track>
          <Progress.Indicator />
        </Progress.Track>
      </Stack>
    </Progress.Root>
  )
}
```

Arquivo: [`examples/Progress/envio.tsx`](../../examples/Progress/envio.tsx)

### Total ainda desconhecido

```tsx
import { Progress, Stack, Text } from 'baseline-ui'

export default function Preparando() {
  return (
    // null = ainda não dá para medir; passe o número assim que souber o total
    <Progress.Root value={null} getAriaValueText={() => 'Calculando o total'}>
      <Stack gap={2}>
        <Progress.Label>
          <Text as="span">Preparando o envio…</Text>
        </Progress.Label>
        <Progress.Track>
          <Progress.Indicator />
        </Progress.Track>
      </Stack>
    </Progress.Root>
  )
}
```

Arquivo: [`examples/Progress/preparando.tsx`](../../examples/Progress/preparando.tsx)

## Contrato técnico

**Tipo:** `compound` — comportamento herdado de `@base-ui/react/progress` (ver [ADR 0001](../decisions/0001-por-que-base-ui.md): Base UI cuida de teclado, foco e ARIA; o baseline-ui só adiciona tokens + CSS).

### Partes

| Parte       | Estilizada pelo baseline-ui       | Classe CSS              |
| ----------- | --------------------------------- | ----------------------- |
| `Root`      | sim                               | `bl-progress`           |
| `Track`     | sim                               | `bl-progress-track`     |
| `Indicator` | sim                               | `bl-progress-indicator` |
| `Label`     | não (reexportado puro do Base UI) | —                       |
| `Value`     | não (reexportado puro do Base UI) | —                       |

### Props

| Nome                  | Valores                                           | Default   | Data-attribute    |
| --------------------- | ------------------------------------------------- | --------- | ----------------- |
| `variant` (em `Root`) | `default`, `info`, `success`, `warning`, `danger` | `default` | `data-bl-variant` |

#### Quando usar cada `variant`

| Valor     | Quando usar                            |
| --------- | -------------------------------------- |
| `default` | Andamento comum.                       |
| `info`    | Andamento informativo, sem julgamento. |
| `success` | Terminou bem.                          |
| `warning` | Perto do limite, pede atenção.         |
| `danger`  | Falhou ou passou do limite.            |

### Estados

- `progressing`
- `complete`
- `indeterminate`

### Tokens consumidos

| Token                 | Origem                                              |
| --------------------- | --------------------------------------------------- |
| `color.bg-subtle`     | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.accent`        | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.info-solid`    | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.success-solid` | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.warning-solid` | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.danger`        | `tokens/semantic.light.json (e semantic.dark.json)` |
| `radius.full`         | `tokens/primitives.json`                            |
| `duration.slow`       | `tokens/primitives.json`                            |
| `easing.standard`     | `tokens/primitives.json`                            |
| `duration.loop`       | `tokens/primitives.json`                            |
| `easing.symmetric`    | `tokens/primitives.json`                            |
