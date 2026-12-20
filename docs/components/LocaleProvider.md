<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# LocaleProvider

Muda o idioma dos textos que os componentes escrevem sozinhos: Fechar, Carregando, Página 2 de 5.

## Quando usar

- O produto não é em português.
- O produto troca de idioma: o provedor acompanha a troca.

## Quando não usar

| Situação                                 | Em vez disso                                              |
| ---------------------------------------- | --------------------------------------------------------- |
| Só um componente precisa de outro texto. | Passe a prop de texto dele, como `closeLabel` ou `label`. |

## Obrigatório

- Use um só, em volta do produto inteiro, perto da raiz. Sem ele, os textos prontos ficam em português.
- Num idioma que não é `pt-BR` nem `en`, passe todos os textos em `texts`: o que faltar sai no idioma de `locale`.

## Recomendado

- Use o mesmo idioma do atributo `lang` da página: o leitor de tela pronuncia os textos pelo `lang`.
- A prop de texto de um componente vence o provedor. Use-a só quando aquele lugar pede outra palavra.

## Exemplos

### Produto em inglês

```tsx
import { useState } from 'react'
import { LocaleProvider, Pagination, Spinner, Stack } from 'baseline-ui'

export default function EmIngles() {
  const [pagina, setPagina] = useState(1)

  return (
    // uma vez, em volta do produto inteiro
    <LocaleProvider locale="en">
      <Stack gap={4} align="start">
        <Spinner />
        {/* com mais de uma paginação na tela, cada uma ganha o próprio nome */}
        <Pagination
          aria-label="Search results"
          page={pagina}
          pageCount={5}
          onPageChange={setPagina}
        />
      </Stack>
    </LocaleProvider>
  )
}
```

Arquivo: [`examples/LocaleProvider/em-ingles.tsx`](../../examples/LocaleProvider/em-ingles.tsx)

## Contrato técnico

**Tipo:** `single` — componente puro, sem motor headless (não há comportamento interativo a herdar).

### Props

| Nome     | Valores       | Default     | Data-attribute |
| -------- | ------------- | ----------- | -------------- |
| `locale` | `pt-BR`, `en` | `undefined` | `undefined`    |

#### Quando usar cada `locale`

| Valor   | Quando usar                                            |
| ------- | ------------------------------------------------------ |
| `pt-BR` | Português do Brasil. É o mesmo que não ter o provedor. |
| `en`    | Inglês.                                                |
