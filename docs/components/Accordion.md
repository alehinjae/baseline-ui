<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# Accordion

Lista de títulos que abrem e fecham o próprio conteúdo.

## Quando usar

- A maioria das pessoas precisa só de uma ou duas seções, como em perguntas frequentes.

## Quando não usar

| Situação                                               | Em vez disso                                                |
| ------------------------------------------------------ | ----------------------------------------------------------- |
| Todo mundo precisa ler tudo.                           | Mostre o conteúdo aberto, com títulos em [Text](./Text.md). |
| As seções são do mesmo nível e só uma aparece por vez. | Use [Tabs](./Tabs.md).                                      |

## Obrigatório

- Mantenha a ordem `Item` › `Header` › `Trigger`, com o `Panel` ao lado do `Header`.
- Não aplique `padding` no `Accordion.Panel`: a altura dele é animada e o conteúdo salta. Ponha o espaço num elemento dentro dele.

## Recomendado

- O `Header` é um `<h3>`. Se a página pedir outro nível, troque com `render={<h2 />}`.
- Use `multiple` quando fizer sentido comparar respostas. O padrão deixa um item aberto por vez.
- Não coloque informação obrigatória só dentro de um item fechado.

## Teclado

| Tecla           | O que faz                                            |
| --------------- | ---------------------------------------------------- |
| Enter ou Espaço | Abre ou fecha o item em foco.                        |
| Tab e Shift+Tab | Vai de um título a outro. As setas não movem o foco. |

## Exemplos

### Perguntas frequentes

```tsx
import { Accordion, Card, Text } from 'baseline-ui'

const perguntas = [
  {
    id: 'cancelar',
    titulo: 'Posso cancelar quando quiser?',
    resposta: 'Pode. O acesso continua até o fim do período já pago.',
  },
  {
    id: 'equipe',
    titulo: 'Quantas pessoas posso convidar?',
    resposta: 'Até cinco no plano básico, sem limite nos demais.',
  },
]

export default function PerguntasFrequentes() {
  return (
    <Card padding="none">
      <Accordion.Root multiple>
        {perguntas.map(({ id, titulo, resposta }) => (
          <Accordion.Item key={id} value={id}>
            <Accordion.Header>
              <Accordion.Trigger>{titulo}</Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel>
              {/* o respiro fica num filho: padding no Panel quebra a animação de altura */}
              <div style={{ padding: 'var(--bl-space-4)' }}>
                <Text>{resposta}</Text>
              </div>
            </Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </Card>
  )
}
```

Arquivo: [`examples/Accordion/perguntas.tsx`](../../examples/Accordion/perguntas.tsx)

## Contrato técnico

**Tipo:** `compound` — comportamento herdado de `@base-ui/react/accordion` (ver [ADR 0001](../decisions/0001-por-que-base-ui.md): Base UI cuida de teclado, foco e ARIA; o baseline-ui só adiciona tokens + CSS).

### Partes

| Parte     | Estilizada pelo baseline-ui | Classe CSS             |
| --------- | --------------------------- | ---------------------- |
| `Root`    | sim                         | `bl-accordion`         |
| `Item`    | sim                         | `bl-accordion-item`    |
| `Header`  | sim                         | `bl-accordion-header`  |
| `Trigger` | sim                         | `bl-accordion-trigger` |
| `Panel`   | sim                         | `bl-accordion-panel`   |

### Estados

- `open`
- `hover`
- `pressed`
- `focus-visible`
- `disabled`
- `starting-style`
- `ending-style`

### Tokens consumidos

| Token                  | Origem                                              |
| ---------------------- | --------------------------------------------------- |
| `color.bg-subtle`      | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.text`           | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.text-muted`     | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.border`         | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.accent`         | `tokens/semantic.light.json (e semantic.dark.json)` |
| `space.2`              | `tokens/primitives.json`                            |
| `space.3`              | `tokens/primitives.json`                            |
| `space.4`              | `tokens/primitives.json`                            |
| `font.sans`            | `tokens/primitives.json`                            |
| `font-size.md`         | `tokens/primitives.json`                            |
| `font-weight.semibold` | `tokens/primitives.json`                            |
| `focus-ring.width`     | `tokens/primitives.json`                            |
| `focus-ring.offset`    | `tokens/primitives.json`                            |
| `size.control-lg`      | `tokens/primitives.json`                            |
| `duration.fast`        | `tokens/primitives.json`                            |
| `easing.standard`      | `tokens/primitives.json`                            |
| `duration.base`        | `tokens/primitives.json`                            |
