<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# Tabs

Alterna entre seções do mesmo assunto, mostrando uma por vez.

## Quando usar

- As seções são do mesmo nível e a pessoa não precisa compará-las.

## Quando não usar

| Situação                                         | Em vez disso                                                              |
| ------------------------------------------------ | ------------------------------------------------------------------------- |
| Cada item leva a outra página.                   | Use uma navegação com links.                                              |
| A pessoa precisa ver duas seções ao mesmo tempo. | Use [Accordion](./Accordion.md) com `multiple`, ou mostre tudo na página. |
| As etapas têm ordem obrigatória.                 | Use páginas ou passos em sequência.                                       |

## Obrigatório

- Cada `Tabs.Tab` tem um `Tabs.Panel` com o mesmo `value`.
- Defina `defaultValue` (ou `value`) com uma aba que existe.

## Recomendado

- Dê nome ao grupo com `aria-label` em `Tabs.List`.
- Use poucas abas, com rótulos de uma ou duas palavras: as que não cabem rolam para o lado e podem passar despercebidas.
- Separe a lista do painel com um Stack dentro do `Tabs.Root`: o Panel não define espaço nem cor de texto.

## Teclado

| Tecla           | O que faz                                                    |
| --------------- | ------------------------------------------------------------ |
| Tab             | Entra na aba ativa e depois vai para o painel.               |
| ← e →           | Move o foco entre as abas e volta ao início no fim da lista. |
| Home e End      | Vai para a primeira ou a última aba.                         |
| Enter ou Espaço | Abre a aba em foco. As setas, sozinhas, não abrem.           |

## Exemplos

### Seções da conta

```tsx
import { Stack, Tabs, Text } from 'baseline-ui'

export default function SecoesDaConta() {
  return (
    <Tabs.Root defaultValue="perfil">
      <Stack gap={3}>
        <Tabs.List aria-label="Seções da conta">
          <Tabs.Tab value="perfil">Perfil</Tabs.Tab>
          <Tabs.Tab value="cobranca">Cobrança</Tabs.Tab>
          <Tabs.Tab value="equipe">Equipe</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="perfil">
          <Text>Nome, foto e contato.</Text>
        </Tabs.Panel>
        <Tabs.Panel value="cobranca">
          <Text>Plano e forma de pagamento.</Text>
        </Tabs.Panel>
        <Tabs.Panel value="equipe">
          <Text>Pessoas com acesso à conta.</Text>
        </Tabs.Panel>
      </Stack>
    </Tabs.Root>
  )
}
```

Arquivo: [`examples/Tabs/secoes.tsx`](../../examples/Tabs/secoes.tsx)

## Contrato técnico

**Tipo:** `compound` — comportamento herdado de `@base-ui/react/tabs` (ver [ADR 0001](../decisions/0001-por-que-base-ui.md): Base UI cuida de teclado, foco e ARIA; o baseline-ui só adiciona tokens + CSS).

### Partes

| Parte       | Estilizada pelo baseline-ui       | Classe CSS      |
| ----------- | --------------------------------- | --------------- |
| `Root`      | sim                               | `bl-tabs`       |
| `List`      | sim                               | `bl-tabs-list`  |
| `Tab`       | sim                               | `bl-tabs-tab`   |
| `Panel`     | sim                               | `bl-tabs-panel` |
| `Indicator` | não (reexportado puro do Base UI) | —               |

### Estados

- `active`
- `hover`
- `pressed`
- `focus-visible`
- `disabled`

### Tokens consumidos

| Token                  | Origem                                              |
| ---------------------- | --------------------------------------------------- |
| `color.bg`             | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.bg-subtle`      | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.text`           | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.text-muted`     | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.accent`         | `tokens/semantic.light.json (e semantic.dark.json)` |
| `space.1`              | `tokens/primitives.json`                            |
| `space.3`              | `tokens/primitives.json`                            |
| `radius.sm`            | `tokens/primitives.json`                            |
| `radius.md`            | `tokens/primitives.json`                            |
| `shadow.card`          | `tokens/primitives.json`                            |
| `font.sans`            | `tokens/primitives.json`                            |
| `font-size.sm`         | `tokens/primitives.json`                            |
| `font-weight.semibold` | `tokens/primitives.json`                            |
| `focus-ring.width`     | `tokens/primitives.json`                            |
| `focus-ring.offset`    | `tokens/primitives.json`                            |
| `size.control-sm`      | `tokens/primitives.json`                            |
| `duration.fast`        | `tokens/primitives.json`                            |
| `easing.standard`      | `tokens/primitives.json`                            |
