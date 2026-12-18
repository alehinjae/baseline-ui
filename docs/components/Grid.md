<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# Grid

Distribui itens em colunas de mesma largura.

## Quando usar

- Mostrar uma coleção de itens parecidos, como cartões.

## Quando não usar

| Situação                               | Em vez disso                                           |
| -------------------------------------- | ------------------------------------------------------ |
| Os itens seguem uma só direção.        | Use [Stack](./Stack.md).                               |
| São dados para comparar linha a linha. | Use uma `<table>`. O baseline-ui ainda não tem tabela. |

## Obrigatório

- `cols` é fixo em qualquer tela. Para mudar por tamanho, defina `gridTemplateColumns` em `style`, como no exemplo.
- Se preferir `className` (com Tailwind, por exemplo), passe também `data-bl-cols={undefined}`. Sem isso, as colunas fixas vencem a sua classe.
- Envolva textos soltos em Text: o Grid não define fonte.

## Recomendado

- Use a mesma escala de `gap` do Stack.

## Exemplos

### Três colunas fixas

```tsx
import { Card, Grid, Text } from 'baseline-ui'

export default function Cartoes() {
  return (
    <Grid cols={3}>
      {['Vídeo', 'Carrossel', 'Foto'].map((formato) => (
        <Card key={formato}>
          <Text>{formato}</Text>
        </Card>
      ))}
    </Grid>
  )
}
```

Arquivo: [`examples/Grid/cartoes.tsx`](../../examples/Grid/cartoes.tsx)

### Colunas que se ajustam à tela

```tsx
import { Card, Grid, Text } from 'baseline-ui'

export default function GradeResponsiva() {
  return (
    // cabem quantas colunas de 240px o espaço permitir, sem media query
    <Grid style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))' }}>
      {['Vídeo', 'Carrossel', 'Foto', 'Texto'].map((formato) => (
        <Card key={formato}>
          <Text>{formato}</Text>
        </Card>
      ))}
    </Grid>
  )
}
```

Arquivo: [`examples/Grid/responsivo.tsx`](../../examples/Grid/responsivo.tsx)

## Contrato técnico

**Tipo:** `single` — componente puro, sem motor headless (não há comportamento interativo a herdar).

**Classe CSS:** `bl-grid`

### Props

| Nome   | Valores                                      | Default | Data-attribute |
| ------ | -------------------------------------------- | ------- | -------------- |
| `cols` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `12` | `1`     | `data-bl-cols` |
| `gap`  | `0`, `1`, `2`, `3`, `4`, `5`, `6`, `7`       | `4`     | `data-bl-gap`  |

### Tokens consumidos

| Token     | Origem                   |
| --------- | ------------------------ |
| `space.1` | `tokens/primitives.json` |
| `space.2` | `tokens/primitives.json` |
| `space.3` | `tokens/primitives.json` |
| `space.4` | `tokens/primitives.json` |
| `space.5` | `tokens/primitives.json` |
| `space.6` | `tokens/primitives.json` |
| `space.7` | `tokens/primitives.json` |
