<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# Pagination

Passa de uma página de resultados para a outra.

## Quando usar

- A lista é longa, e a pessoa pode querer voltar ao ponto em que estava.

## Quando não usar

| Situação                  | Em vez disso                                                        |
| ------------------------- | ------------------------------------------------------------------- |
| São passos de uma tarefa. | Use botões com o nome do próximo passo. Veja [Button](./Button.md). |
| Cabe tudo numa página.    | Mostre a lista inteira.                                             |

## Obrigatório

- Ao trocar de página, leve a pessoa ao começo da lista.

## Recomendado

- Guarde a página no endereço, para o botão de voltar funcionar.
- Em outro idioma, passe `previousLabel`, `nextLabel`, `statusLabel` e `aria-label`.

## Teclado

| Tecla           | O que faz                                                                              |
| --------------- | -------------------------------------------------------------------------------------- |
| Enter ou Espaço | Vai para a página do botão. No fim da lista, o botão continua com o foco, mas não age. |

## Exemplos

### Lista em páginas

```tsx
import { useState } from 'react'
import { Pagination } from 'baseline-ui'

export default function Lista() {
  const [pagina, setPagina] = useState(2)
  return <Pagination page={pagina} pageCount={8} onPageChange={setPagina} />
}
```

Arquivo: [`examples/Pagination/lista.tsx`](../../examples/Pagination/lista.tsx)

## Contrato técnico

**Tipo:** `single` — componente puro, sem motor headless (não há comportamento interativo a herdar).

**Classe CSS:** `bl-pagination`

### Estados

- `focus-visible`
- `disabled`

### Tokens consumidos

| Token              | Origem                                              |
| ------------------ | --------------------------------------------------- |
| `space.3`          | `tokens/primitives.json`                            |
| `space.4`          | `tokens/primitives.json`                            |
| `font.sans`        | `tokens/primitives.json`                            |
| `font-size.sm`     | `tokens/primitives.json`                            |
| `color.text-muted` | `tokens/semantic.light.json (e semantic.dark.json)` |
