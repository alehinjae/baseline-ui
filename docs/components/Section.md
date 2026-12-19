<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# Section

Trecho da página com título próprio e espaço até o próximo.

## Quando usar

- A página tem dois assuntos ou mais.

## Quando não usar

| Situação                                | Em vez disso                     |
| --------------------------------------- | -------------------------------- |
| O trecho precisa se destacar do fundo.  | Use [Card](./Card.md).           |
| A pessoa pode querer esconder o trecho. | Use [Accordion](./Accordion.md). |

## Obrigatório

- Dê um título que diga o assunto: ele também é o nome da região para leitores de tela.

## Recomendado

- Dentro de outra seção, use `titleAs="h3"`.
- Deixe as seções irmãs uma logo após a outra: o espaço entre elas já vem pronto.

## Exemplos

### Configurações

```tsx
import { Button, Section, Text } from 'baseline-ui'

export default function Configuracoes() {
  return (
    <div>
      <Section
        title="Equipe"
        titleAs="h3"
        description="Quem pode editar este projeto."
        actions={
          <Button variant="outline" size="sm">
            Convidar
          </Button>
        }
      >
        <Text>Ana Prado e Caio Reis</Text>
      </Section>
      <Section title="Cobrança" titleAs="h3">
        <Text>Próxima fatura em 5 de março.</Text>
      </Section>
    </div>
  )
}
```

Arquivo: [`examples/Section/configuracoes.tsx`](../../examples/Section/configuracoes.tsx)

## Contrato técnico

**Tipo:** `single` — componente puro, sem motor headless (não há comportamento interativo a herdar).

**Classe CSS:** `bl-section`

### Props

| Nome      | Valores    | Default | Data-attribute |
| --------- | ---------- | ------- | -------------- |
| `titleAs` | `h2`, `h3` | `h2`    | `undefined`    |

### Tokens consumidos

| Token                  | Origem                                              |
| ---------------------- | --------------------------------------------------- |
| `space.4`              | `tokens/primitives.json`                            |
| `font.sans`            | `tokens/primitives.json`                            |
| `space.6`              | `tokens/primitives.json`                            |
| `space.2`              | `tokens/primitives.json`                            |
| `font.heading`         | `tokens/primitives.json`                            |
| `font-size.lg`         | `tokens/primitives.json`                            |
| `font-weight.semibold` | `tokens/primitives.json`                            |
| `line-height.compact`  | `tokens/primitives.json`                            |
| `font-size.md`         | `tokens/primitives.json`                            |
| `line-height.normal`   | `tokens/primitives.json`                            |
| `color.text`           | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.text-muted`     | `tokens/semantic.light.json (e semantic.dark.json)` |
