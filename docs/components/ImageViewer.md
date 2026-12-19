<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# ImageViewer

Abre imagens grandes por cima da página, com botões dos lados e miniaturas embaixo.

## Quando usar

- A imagem na página é pequena ou cortada, e vale ver de perto.

## Quando não usar

| Situação                                           | Em vez disso                   |
| -------------------------------------------------- | ------------------------------ |
| A imagem já aparece inteira e em bom tamanho.      | Deixe só a imagem.             |
| É preciso decidir algo ou preencher um formulário. | Use [Dialog](./Dialog.md).     |
| Basta passar as imagens sem sair da página.        | Use [Carousel](./Carousel.md). |

## Obrigatório

- Abra a partir de um botão com nome: a imagem dentro de um `<button>`, por exemplo.
- Dê a cada imagem um `alt` que diga o que ela mostra.

## Recomendado

- Abra na imagem que a pessoa clicou, com `index`.
- Se a página acompanha a posição, como um Carousel com o mesmo `index`, passe em `finalFocus` o botão da imagem atual: o que abriu pode ter saído de vista.
- Se houver uma versão pequena, passe em `thumbnail`: sem ela, as miniaturas baixam a imagem inteira.
- Em outro idioma, passe os textos: `closeLabel`, `previousLabel`, `nextLabel`, `loadingLabel`, `errorLabel`, `statusLabel` e `thumbnailLabel`.

## Teclado

| Tecla              | O que faz                                                                        |
| ------------------ | -------------------------------------------------------------------------------- |
| Seta para os lados | Passa para a imagem do lado, com o foco em qualquer parte da janela.             |
| Tab e Shift+Tab    | Percorre os controles sem sair da janela. As miniaturas contam como um ponto só. |
| Esc                | Fecha e devolve o foco a quem abriu.                                             |

## Exemplos

### Ver as fotos em tamanho grande

```tsx
import { useState } from 'react'
import { Button, ImageViewer } from 'baseline-ui'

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

export default function Ampliar() {
  const [aberto, setAberto] = useState(false)

  return (
    <>
      <Button variant="outline" onClick={() => setAberto(true)}>
        Ver {fotos.length} fotos
      </Button>
      <ImageViewer
        images={fotos}
        title="A serra em três horários"
        open={aberto}
        onOpenChange={setAberto}
      />
    </>
  )
}
```

Arquivo: [`examples/ImageViewer/ampliar.tsx`](../../examples/ImageViewer/ampliar.tsx)

## Contrato técnico

**Tipo:** `single` — comportamento herdado de `@base-ui/react/dialog` (ver [ADR 0001](../decisions/0001-por-que-base-ui.md): Base UI cuida de teclado, foco e ARIA; o baseline-ui só adiciona tokens + CSS).

**Classe CSS:** `bl-image-viewer`

### Estados

- `open`
- `starting-style`
- `ending-style`
- `hover`
- `pressed`
- `focus-visible`

### Tokens consumidos

| Token                  | Origem                                              |
| ---------------------- | --------------------------------------------------- |
| `layer.dialog`         | `tokens/primitives.json`                            |
| `font.sans`            | `tokens/primitives.json`                            |
| `duration.base`        | `tokens/primitives.json`                            |
| `easing.standard`      | `tokens/primitives.json`                            |
| `space.3`              | `tokens/primitives.json`                            |
| `space.1`              | `tokens/primitives.json`                            |
| `space.4`              | `tokens/primitives.json`                            |
| `font.heading`         | `tokens/primitives.json`                            |
| `font-size.lg`         | `tokens/primitives.json`                            |
| `font-weight.semibold` | `tokens/primitives.json`                            |
| `line-height.compact`  | `tokens/primitives.json`                            |
| `size.control-lg`      | `tokens/primitives.json`                            |
| `radius.md`            | `tokens/primitives.json`                            |
| `space.2`              | `tokens/primitives.json`                            |
| `radius.sm`            | `tokens/primitives.json`                            |
| `font-size.md`         | `tokens/primitives.json`                            |
| `space.9`              | `tokens/primitives.json`                            |
| `focus-ring.width`     | `tokens/primitives.json`                            |
| `focus-ring.offset`    | `tokens/primitives.json`                            |
| `color.text`           | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.bg`             | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.text-muted`     | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.bg-subtle`      | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.border`         | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.accent`         | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.border-strong`  | `tokens/semantic.light.json (e semantic.dark.json)` |
