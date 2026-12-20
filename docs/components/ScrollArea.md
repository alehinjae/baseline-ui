<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# ScrollArea

Área que rola com a barra flutuando por cima, sem tomar largura do conteúdo.

## Quando usar

- Uma lista ou um painel com altura limitada pode passar dela.
- O conteúdo cresce enquanto a pessoa olha, como uma conversa ou um histórico, e não pode pular para o lado.

## Quando não usar

| Situação                                 | Em vez disso                                                                  |
| ---------------------------------------- | ----------------------------------------------------------------------------- |
| Uma faixa de itens que rola para o lado. | Use [Carousel](./Carousel.md).                                                |
| A página inteira rola.                   | Deixe a rolagem do navegador: a barra do sistema é a que a pessoa espera ali. |

## Obrigatório

- Dê a altura na caixa de fora, por `className` ou `style`: `max-height` para crescer até um limite, `height` para ocupar um espaço fixo. Sem altura, nada rola.
- Dê um nome com `aria-label` e um papel com `role`, como `region` ou `log`. A área recebe foco pelo teclado, e o leitor de tela anuncia esse nome.
- Não ponha uma ScrollArea dentro de outra na mesma direção: a roda do mouse fica presa na de dentro.

## Recomendado

- Para rolar até o fim, como numa conversa, use `viewportRef` e mude o `scrollTop` desse elemento.
- A barra avisa sozinha quando o conteúdo passa a não caber. Não acrescente outro aviso de que há mais.

## Teclado

| Tecla                                  | O que faz                            |
| -------------------------------------- | ------------------------------------ |
| Tab                                    | Leva o foco à área e mostra a barra. |
| ↑ e ↓, Page Up e Page Down, Home e End | Rolam a área.                        |

## Exemplos

### Histórico que cresce

```tsx
import { useState } from 'react'
import { Button, ScrollArea, Stack, Text } from 'baseline-ui'

const inicio = ['Pedido criado', 'Pagamento aprovado', 'Separando os itens']

export default function Historico() {
  const [eventos, setEventos] = useState(inicio)

  return (
    <Stack gap={3} align="start">
      {/* a altura fica na caixa de fora; quando a lista passa dela, a barra avisa */}
      <ScrollArea aria-label="Histórico do pedido" role="region" style={{ maxHeight: 160 }}>
        <Stack gap={2}>
          {eventos.map((evento, i) => (
            <Text key={i}>{evento}</Text>
          ))}
        </Stack>
      </ScrollArea>
      <Button
        variant="outline"
        onClick={() => setEventos((atual) => [...atual, `Atualização ${atual.length + 1}`])}
      >
        Adicionar atualização
      </Button>
    </Stack>
  )
}
```

Arquivo: [`examples/ScrollArea/historico.tsx`](../../examples/ScrollArea/historico.tsx)

## Contrato técnico

**Tipo:** `single` — comportamento herdado de `ScrollArea` (ver [ADR 0001](../decisions/0001-por-que-base-ui.md): Base UI cuida de teclado, foco e ARIA; o baseline-ui só adiciona tokens + CSS).

**Classe CSS:** `bl-scroll-area`

### Props

| Nome | Valores | Default | Data-attribute |
| ---- | ------- | ------- | -------------- |

### Estados

- `focus-visible`
- `hover`

### Tokens consumidos

| Token                        | Origem                                              |
| ---------------------------- | --------------------------------------------------- |
| `size.scrollbar`             | `tokens/primitives.json`                            |
| `size.scrollbar-thumb`       | `tokens/primitives.json`                            |
| `size.scrollbar-thumb-hover` | `tokens/primitives.json`                            |
| `duration.fast`              | `tokens/primitives.json`                            |
| `duration.slower`            | `tokens/primitives.json`                            |
| `radius.full`                | `tokens/primitives.json`                            |
| `space.2`                    | `tokens/primitives.json`                            |
| `space.6`                    | `tokens/primitives.json`                            |
| `easing.standard`            | `tokens/primitives.json`                            |
| `focus-ring.width`           | `tokens/primitives.json`                            |
| `focus-ring.offset`          | `tokens/primitives.json`                            |
| `color.border-strong`        | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.text-muted`           | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.accent`               | `tokens/semantic.light.json (e semantic.dark.json)` |
