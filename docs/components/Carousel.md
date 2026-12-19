<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# Carousel

Vários itens no espaço de um, que passam com botões, com o dedo ou com o teclado.

## Quando usar

- São várias imagens da mesma coisa, e a primeira já diz o principal.
- Uma faixa de itens parecidos, em que ver alguns já basta.

## Quando não usar

| Situação                                         | Em vez disso                                                          |
| ------------------------------------------------ | --------------------------------------------------------------------- |
| A pessoa precisa comparar os itens ou ver todos. | Mostre todos numa grade. Veja [Grid](./Grid.md).                      |
| Cada item é um assunto diferente.                | Use abas, com o nome de cada assunto à vista. Veja [Tabs](./Tabs.md). |
| É uma lista longa de resultados.                 | Use [Pagination](./Pagination.md).                                    |

## Obrigatório

- Dê um nome com `aria-label`: diz o que há no carrossel, e não “carrossel”.
- Cada filho é um item. Em `strip`, a largura é a do próprio item.

## Recomendado

- Não deixe nada essencial só a partir do segundo item: muita gente não passa do primeiro.
- Com imagens de outro lugar ou pesadas, use `lazy`: cada uma só é baixada quando está para aparecer.
- Em outro idioma, passe `previousLabel`, `nextLabel`, `statusLabel` e `aria-roledescription`.

## Teclado

| Tecla              | O que faz                                                                          |
| ------------------ | ---------------------------------------------------------------------------------- |
| Seta para os lados | Com o foco em qualquer parte do carrossel, passa para o item do lado.              |
| Enter ou Espaço    | No botão, anda para o lado dele. No fim, o botão continua com o foco, mas não age. |

## Exemplos

### Uma foto por vez

```tsx
import { Carousel } from 'baseline-ui'

// Imagens de exemplo, desenhadas aqui para não depender de arquivo nem da rede.
const paisagem = (ceu: string, morro: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800"><rect width="1200" height="800" fill="${ceu}"/><circle cx="880" cy="230" r="90" fill="#fff" opacity=".8"/><path d="M0 800V520l300-200 260 230 220-150 420 330v70z" fill="${morro}"/></svg>`,
  )}`
const fotos = [
  { src: paisagem('#f9c784', '#7a4b3a'), alt: 'Serra ao amanhecer' },
  { src: paisagem('#8ecae6', '#2d6a4f'), alt: 'Serra ao meio-dia' },
  { src: paisagem('#34406b', '#141a33'), alt: 'Serra à noite' },
]

export default function Fotos() {
  return (
    <Carousel aria-label="A serra em três horários" style={{ maxWidth: 360 }} lazy>
      {fotos.map((foto) => (
        <img
          key={foto.alt}
          src={foto.src}
          alt={foto.alt}
          style={{ display: 'block', width: '100%' }}
        />
      ))}
    </Carousel>
  )
}
```

Arquivo: [`examples/Carousel/fotos.tsx`](../../examples/Carousel/fotos.tsx)

### Faixa de itens

```tsx
import { Card, Carousel, Text } from 'baseline-ui'

const aulas = ['Desenho', 'Cerâmica', 'Marcenaria', 'Fotografia', 'Bordado', 'Gravura']

export default function Faixa() {
  return (
    <Carousel aria-label="Aulas desta semana" layout="strip">
      {aulas.map((aula) => (
        <Card key={aula} style={{ width: 200, height: 120, boxSizing: 'border-box' }}>
          <Text>{aula}</Text>
        </Card>
      ))}
    </Carousel>
  )
}
```

Arquivo: [`examples/Carousel/faixa.tsx`](../../examples/Carousel/faixa.tsx)

## Contrato técnico

**Tipo:** `single` — comportamento herdado de `@base-ui/react/button` (ver [ADR 0001](../decisions/0001-por-que-base-ui.md): Base UI cuida de teclado, foco e ARIA; o baseline-ui só adiciona tokens + CSS).

**Classe CSS:** `bl-carousel`

### Props

| Nome     | Valores           | Default  | Data-attribute   |
| -------- | ----------------- | -------- | ---------------- |
| `layout` | `single`, `strip` | `single` | `data-bl-layout` |
| `lazy`   | `true`, `false`   | `false`  | `undefined`      |

#### Quando usar cada `layout`

| Valor    | Quando usar                                                                                |
| -------- | ------------------------------------------------------------------------------------------ |
| `single` | Um item por vez, na largura toda.                                                          |
| `strip`  | Vários à vista, cada um com a própria largura; o botão passa todos os que estavam à vista. |

### Estados

- `hover`
- `pressed`
- `focus-visible`
- `disabled`

### Tokens consumidos

| Token                | Origem                                              |
| -------------------- | --------------------------------------------------- |
| `font.sans`          | `tokens/primitives.json`                            |
| `focus-ring.width`   | `tokens/primitives.json`                            |
| `focus-ring.offset`  | `tokens/primitives.json`                            |
| `space.2`            | `tokens/primitives.json`                            |
| `size.control-md`    | `tokens/primitives.json`                            |
| `radius.full`        | `tokens/primitives.json`                            |
| `shadow.card`        | `tokens/primitives.json`                            |
| `duration.fast`      | `tokens/primitives.json`                            |
| `easing.standard`    | `tokens/primitives.json`                            |
| `space.1`            | `tokens/primitives.json`                            |
| `font-size.xs`       | `tokens/primitives.json`                            |
| `font-weight.medium` | `tokens/primitives.json`                            |
| `line-height.tight`  | `tokens/primitives.json`                            |
| `color.accent`       | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.text`         | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.bg`           | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.border`       | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.bg-subtle`    | `tokens/semantic.light.json (e semantic.dark.json)` |
