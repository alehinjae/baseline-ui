<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# Alert

Mensagem sobre o estado do sistema, perto de onde importa.

## Quando usar

- Algo deu errado, terminou ou merece cuidado antes de seguir.

## Quando não usar

| Situação                                     | Em vez disso                                 |
| -------------------------------------------- | -------------------------------------------- |
| O erro é de um campo só.                     | Use `Field.Error`. Veja [Field](./Field.md). |
| A pessoa precisa decidir antes de continuar. | Use [Dialog](./Dialog.md).                   |
| É uma etiqueta de categoria.                 | Use [Badge](./Badge.md).                     |

## Obrigatório

- O Alert tem `role="alert"`, que interrompe o leitor de tela. Se o aviso já está na página ao abrir, passe `role="note"`. Se é um sucesso sem urgência, `role="status"`.
- Diga o que aconteceu e o que fazer, não só “Erro”.

## Recomendado

- Mostre um Alert por vez em cada área.
- `title` é um parágrafo em negrito, não um título do documento.

## Exemplos

### Erro com saída

```tsx
import { Alert, Button, Stack, Text } from 'baseline-ui'

export default function ErroAoSalvar() {
  return (
    <Stack gap={3} align="start">
      <Alert variant="danger" title="Não foi possível salvar">
        A conexão caiu. Suas alterações continuam nesta página.
      </Alert>
      <Button variant="outline">Tentar de novo</Button>
      <Text variant="muted-sm">Última versão salva às 14h02</Text>
    </Stack>
  )
}
```

Arquivo: [`examples/Alert/erro-ao-salvar.tsx`](../../examples/Alert/erro-ao-salvar.tsx)

### Aviso fixo na página

```tsx
import { Alert } from 'baseline-ui'

export default function AvisoFixo() {
  return (
    // já estava na página ao abrir: role="note" evita interromper o leitor de tela
    <Alert variant="info" role="note" title="Plano de teste">
      Você tem até 30 de junho para escolher um plano.
    </Alert>
  )
}
```

Arquivo: [`examples/Alert/aviso-fixo.tsx`](../../examples/Alert/aviso-fixo.tsx)

## Contrato técnico

**Tipo:** `single` — componente puro, sem motor headless (não há comportamento interativo a herdar).

**Classe CSS:** `bl-alert`

### Props

| Nome      | Valores                                | Default | Data-attribute    |
| --------- | -------------------------------------- | ------- | ----------------- |
| `variant` | `info`, `success`, `warning`, `danger` | `info`  | `data-bl-variant` |

#### Quando usar cada `variant`

| Valor     | Quando usar                                    |
| --------- | ---------------------------------------------- |
| `info`    | Informação que ajuda a seguir.                 |
| `success` | Algo terminou bem.                             |
| `warning` | Risco ou limite próximo. Ainda dá para evitar. |
| `danger`  | Falhou ou bloqueia a pessoa.                   |

### Tokens consumidos

| Token                       | Origem                                              |
| --------------------------- | --------------------------------------------------- |
| `color.info-soft-bg`        | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.info-soft-text`      | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.info-soft-border`    | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.success-soft-bg`     | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.success-soft-text`   | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.success-soft-border` | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.warning-soft-bg`     | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.warning-soft-text`   | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.warning-soft-border` | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.danger-soft-bg`      | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.danger-soft-text`    | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.danger-soft-border`  | `tokens/semantic.light.json (e semantic.dark.json)` |
| `space.1`                   | `tokens/primitives.json`                            |
| `space.2`                   | `tokens/primitives.json`                            |
| `space.3`                   | `tokens/primitives.json`                            |
| `space.4`                   | `tokens/primitives.json`                            |
| `radius.md`                 | `tokens/primitives.json`                            |
| `font.sans`                 | `tokens/primitives.json`                            |
| `font-size.md`              | `tokens/primitives.json`                            |
| `font-weight.semibold`      | `tokens/primitives.json`                            |
| `font-weight.bold`          | `tokens/primitives.json`                            |
| `line-height.normal`        | `tokens/primitives.json`                            |
