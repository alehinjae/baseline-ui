<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# Drawer

Painel preso à borda da tela, para ajustar algo sem sair da página.

## Quando usar

- Filtros e opções que, no celular, não cabem ao lado do conteúdo.
- Um formulário mais longo que um diálogo, ligado ao que está na tela.

## Quando não usar

| Situação                                             | Em vez disso                         |
| ---------------------------------------------------- | ------------------------------------ |
| É uma decisão curta.                                 | Use [Dialog](./Dialog.md).           |
| Há espaço para mostrar o painel ao lado do conteúdo. | Use [PanelLayout](./PanelLayout.md). |
| É a navegação principal, e cabe na tela.             | Deixe os links à vista.              |

## Obrigatório

- Inclua sempre `Drawer.Title`: é ele que dá nome à gaveta.
- Ponha o conteúdo em `Drawer.Body`: é ele que rola, com título e ações sempre à vista.

## Recomendado

- O botão de fechar já vem pronto. Em outro idioma, passe `closeLabel`.
- No botão principal, diga o resultado: “Ver 24 itens”, e não “OK”.

## Teclado

| Tecla           | O que faz                                   |
| --------------- | ------------------------------------------- |
| Enter ou Espaço | No gatilho, abre e leva o foco para dentro. |
| Tab e Shift+Tab | Percorre os controles sem sair da gaveta.   |
| Esc             | Fecha e devolve o foco ao gatilho.          |

## Exemplos

### Filtros no celular

```tsx
import { useState } from 'react'
import { Button, Checkbox, Drawer, Stack } from 'baseline-ui'

const situacoes = ['Aberto', 'Em andamento', 'Concluído']

export default function Filtros() {
  const [marcadas, setMarcadas] = useState(['Aberto'])

  return (
    <Drawer.Root>
      <Drawer.Trigger render={<Button variant="outline" />}>
        Filtros ({marcadas.length})
      </Drawer.Trigger>
      <Drawer.Popup>
        <Drawer.Title>Filtros</Drawer.Title>
        <Drawer.Body>
          <Stack gap={1} role="group" aria-label="Situação">
            {situacoes.map((situacao) => (
              <Checkbox
                key={situacao}
                checked={marcadas.includes(situacao)}
                onCheckedChange={(sim) =>
                  setMarcadas(
                    sim ? [...marcadas, situacao] : marcadas.filter((s) => s !== situacao),
                  )
                }
              >
                {situacao}
              </Checkbox>
            ))}
          </Stack>
        </Drawer.Body>
        <Drawer.Actions>
          <Button variant="ghost" onClick={() => setMarcadas([])}>
            Limpar
          </Button>
          <Drawer.Close render={<Button />}>Ver resultados</Drawer.Close>
        </Drawer.Actions>
      </Drawer.Popup>
    </Drawer.Root>
  )
}
```

Arquivo: [`examples/Drawer/filtros.tsx`](../../examples/Drawer/filtros.tsx)

## Contrato técnico

**Tipo:** `compound` — comportamento herdado de `@base-ui/react/dialog` (ver [ADR 0001](../decisions/0001-por-que-base-ui.md): Base UI cuida de teclado, foco e ARIA; o baseline-ui só adiciona tokens + CSS).

### Partes

| Parte     | Estilizada pelo baseline-ui       | Classe CSS          |
| --------- | --------------------------------- | ------------------- |
| `Root`    | não (reexportado puro do Base UI) | —                   |
| `Trigger` | não (reexportado puro do Base UI) | —                   |
| `Close`   | não (reexportado puro do Base UI) | —                   |
| `Popup`   | sim                               | `bl-drawer-popup`   |
| `Title`   | sim                               | `bl-drawer-title`   |
| `Body`    | sim                               | `bl-drawer-body`    |
| `Actions` | sim                               | `bl-drawer-actions` |

### Props

| Nome                | Valores        | Default | Data-attribute |
| ------------------- | -------------- | ------- | -------------- |
| `side` (em `Popup`) | `start`, `end` | `end`   | `data-bl-side` |

#### Quando usar cada `side`

| Valor   | Quando usar                      |
| ------- | -------------------------------- |
| `start` | Navegação.                       |
| `end`   | Filtros, detalhes e formulários. |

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
| `layer.drawer`         | `tokens/primitives.json`                            |
| `duration.base`        | `tokens/primitives.json`                            |
| `easing.standard`      | `tokens/primitives.json`                            |
| `size.dialog`          | `tokens/primitives.json`                            |
| `font.sans`            | `tokens/primitives.json`                            |
| `shadow.popup`         | `tokens/primitives.json`                            |
| `duration.slow`        | `tokens/primitives.json`                            |
| `size.control-lg`      | `tokens/primitives.json`                            |
| `space.1`              | `tokens/primitives.json`                            |
| `space.2`              | `tokens/primitives.json`                            |
| `space.4`              | `tokens/primitives.json`                            |
| `space.8`              | `tokens/primitives.json`                            |
| `font.heading`         | `tokens/primitives.json`                            |
| `font-size.xl`         | `tokens/primitives.json`                            |
| `font-weight.semibold` | `tokens/primitives.json`                            |
| `line-height.compact`  | `tokens/primitives.json`                            |
| `radius.md`            | `tokens/primitives.json`                            |
| `focus-ring.width`     | `tokens/primitives.json`                            |
| `focus-ring.offset`    | `tokens/primitives.json`                            |
| `space.3`              | `tokens/primitives.json`                            |
| `color.text`           | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.bg`             | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.bg-subtle`      | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.border`         | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.accent`         | `tokens/semantic.light.json (e semantic.dark.json)` |
