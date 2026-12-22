<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# Table

Dados em linhas e colunas, para comparar, com linhas que podem abrir algo e virar cartões.

## Quando usar

- A pessoa compara o mesmo dado entre vários itens, como valor, data ou situação.
- Cada item tem três ou mais dados, e as colunas ajudam a achar o que procura.

## Quando não usar

| Situação                                            | Em vez disso                          |
| --------------------------------------------------- | ------------------------------------- |
| Cada item se lê sozinho, com imagem ou texto livre. | Use [Card](./Card.md) dentro de Grid. |
| Serve só para alinhar partes da tela.               | Use [Grid](./Grid.md) ou Stack.       |
| São títulos que abrem o próprio conteúdo.           | Use [Accordion](./Accordion.md).      |

## Obrigatório

- Dê nome à tabela com `caption`. Se o título já está na página, use `captionHidden` ou `aria-labelledby`.
- A primeira célula de cada linha é o `Table.RowHeader`, com o que identifica o item.
- Linha com `onAction` precisa de um `Table.RowButton` no `RowHeader`: é por ele que o teclado e o leitor de tela chegam à ação. Não repita a ação no `onClick` dele.
- Com `stacked`, dê `label` a cada `Table.Cell` com um dado: o cabeçalho some nos cartões. Não ponha controles no cabeçalho.
- Coluna sem título à vista, como a de botões, leva `labelHidden` no `Table.Head`, com o nome dentro.
- `Table.Loading` e `Table.Empty` entram no lugar do `Table.Body`, e `columns` é o número de colunas da tabela.

## Recomendado

- Alinhe números com `align="end"`, no `Table.Head` e no `Table.Cell`.
- `stickyHeader` acompanha a página só enquanto a tabela cabe na largura. Se ela rolar para o lado, dê `max-height` à caixa, por `className` ou `style`: o cabeçalho fica preso dentro dela.
- Embaixo de uma barra fixa do produto, defina `--table-header-offset` com a altura dela.
- Quando a linha abre um detalhe na mesma página, ponha `aria-expanded` no `Table.RowButton`.
- Defina a largura das colunas no `Table.Head` se elas não podem mudar quando os dados chegam.

## Teclado

| Tecla           | O que faz                                                                                     |
| --------------- | --------------------------------------------------------------------------------------------- |
| Tab             | Vai ao próximo botão de linha ou controle. Se a tabela rola para o lado, passa antes por ela. |
| ↑ e ↓           | No botão de uma linha, vão ao da linha vizinha. Com o foco na tabela que rola, rolam a área.  |
| ← e →           | Com o foco na tabela que rola, rolam para o lado.                                             |
| Enter ou Espaço | Faz a ação da linha.                                                                          |

## Exemplos

### Linhas que abrem

```tsx
import { useState } from 'react'
import { Badge, Stack, Table, Text } from 'baseline-ui'

const pedidos = [
  { id: 'A-102', cliente: 'Ana Prado', situacao: 'Entregue', valor: 'R$ 480,00' },
  { id: 'A-103', cliente: 'Caio Reis', situacao: 'Em andamento', valor: 'R$ 1.250,00' },
  { id: 'A-104', cliente: 'Lia Moura', situacao: 'Em andamento', valor: 'R$ 96,50' },
]

export default function LinhasQueAbrem() {
  const [aberto, setAberto] = useState<string>()
  const pedido = pedidos.find(({ id }) => id === aberto)

  return (
    <Stack gap={4}>
      <Table.Root caption="Pedidos de julho" stickyHeader stacked>
        <Table.Header>
          <Table.Row>
            <Table.Head>Cliente</Table.Head>
            <Table.Head>Situação</Table.Head>
            <Table.Head align="end">Valor</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {pedidos.map(({ id, cliente, situacao, valor }) => (
            // a ação fica na linha; o RowButton é o caminho do teclado até ela
            <Table.Row
              key={id}
              selected={id === aberto}
              onAction={() => setAberto(id === aberto ? undefined : id)}
            >
              <Table.RowHeader>
                <Table.RowButton aria-expanded={id === aberto}>{cliente}</Table.RowButton>
                <Text variant="muted-sm" as="div">
                  Pedido {id}
                </Text>
              </Table.RowHeader>
              {/* label: o nome da coluna, quando a linha vira cartão */}
              <Table.Cell label="Situação">
                <Badge variant={situacao === 'Entregue' ? 'green' : 'blue'}>{situacao}</Badge>
              </Table.Cell>
              <Table.Cell label="Valor" align="end">
                {valor}
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
      <Text role="status">
        {pedido ? `Pedido ${pedido.id}, de ${pedido.cliente}` : 'Escolha um pedido para ver mais.'}
      </Text>
    </Stack>
  )
}
```

Arquivo: [`examples/Table/linhas-que-abrem.tsx`](../../examples/Table/linhas-que-abrem.tsx)

### Em grupos

```tsx
import { Table } from 'baseline-ui'

const turnos = [
  {
    nome: 'Manhã',
    aulas: [
      { nome: 'Cerâmica', sala: 'Ateliê 1', vagas: 12 },
      { nome: 'Desenho', sala: 'Ateliê 3', vagas: 8 },
    ],
  },
  {
    nome: 'Noite',
    aulas: [
      { nome: 'Fotografia', sala: 'Estúdio', vagas: 6 },
      { nome: 'Gravura', sala: 'Ateliê 2', vagas: 10 },
    ],
  },
]

export default function EmGrupos() {
  return (
    <Table.Root caption="Aulas desta semana" density="compact">
      <Table.Header>
        <Table.Row>
          <Table.Head>Aula</Table.Head>
          <Table.Head>Sala</Table.Head>
          <Table.Head align="end">Vagas</Table.Head>
        </Table.Row>
      </Table.Header>
      {/* um Body por grupo */}
      {turnos.map(({ nome, aulas }) => (
        <Table.Body key={nome}>
          <Table.GroupHeader columns={3}>{nome}</Table.GroupHeader>
          {aulas.map((aula) => (
            <Table.Row key={aula.nome}>
              <Table.RowHeader>{aula.nome}</Table.RowHeader>
              <Table.Cell>{aula.sala}</Table.Cell>
              <Table.Cell align="end">{aula.vagas}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      ))}
    </Table.Root>
  )
}
```

Arquivo: [`examples/Table/em-grupos.tsx`](../../examples/Table/em-grupos.tsx)

### Carregando e vazia

```tsx
import { useState } from 'react'
import { Button, EmptyState, Stack, Table, ToggleGroup } from 'baseline-ui'

const arquivos = [
  { nome: 'Contrato assinado', tamanho: '240 KB' },
  { nome: 'Planta da sala', tamanho: '1,2 MB' },
  { nome: 'Lista de presença', tamanho: '18 KB' },
]

export default function CarregandoEVazia() {
  const [estado, setEstado] = useState('carregando')

  return (
    <Stack gap={4}>
      <ToggleGroup.Root
        aria-label="Estado da tabela"
        value={[estado]}
        onValueChange={([novo]) => novo && setEstado(novo)}
      >
        <ToggleGroup.Item value="carregando">Carregando</ToggleGroup.Item>
        <ToggleGroup.Item value="pronta">Pronta</ToggleGroup.Item>
        <ToggleGroup.Item value="vazia">Vazia</ToggleGroup.Item>
      </ToggleGroup.Root>
      <Table.Root caption="Arquivos do projeto" captionHidden>
        <Table.Header>
          <Table.Row>
            <Table.Head>Nome</Table.Head>
            {/* com a largura definida, a coluna não muda quando os dados chegam */}
            <Table.Head align="end" style={{ width: '30%' }}>
              Tamanho
            </Table.Head>
          </Table.Row>
        </Table.Header>
        {estado === 'carregando' && <Table.Loading columns={2} rows={3} />}
        {estado === 'vazia' && (
          <Table.Empty columns={2}>
            <EmptyState
              title="Nenhum arquivo neste projeto"
              titleAs="h4"
              action={<Button variant="outline">Enviar arquivo</Button>}
            />
          </Table.Empty>
        )}
        {estado === 'pronta' && (
          <Table.Body>
            {arquivos.map(({ nome, tamanho }) => (
              <Table.Row key={nome}>
                <Table.RowHeader>{nome}</Table.RowHeader>
                <Table.Cell align="end">{tamanho}</Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        )}
      </Table.Root>
    </Stack>
  )
}
```

Arquivo: [`examples/Table/carregando-e-vazia.tsx`](../../examples/Table/carregando-e-vazia.tsx)

## Contrato técnico

**Tipo:** `compound` — componente puro, sem motor headless (não há comportamento interativo a herdar).

### Partes

| Parte         | Estilizada pelo baseline-ui | Classe CSS                                                                                   |
| ------------- | --------------------------- | -------------------------------------------------------------------------------------------- |
| `Root`        | sim                         | `bl-table` — a caixa de fora; `className` e `style` vão para ela, e o resto para o `<table>` |
| `Header`      | sim                         | `bl-table-header`                                                                            |
| `Body`        | sim                         | `bl-table-body`                                                                              |
| `Row`         | sim                         | `bl-table-row` — `onAction` faz a linha toda responder ao clique                             |
| `Head`        | sim                         | `bl-table-head`                                                                              |
| `RowHeader`   | sim                         | `bl-table-row-header`                                                                        |
| `RowButton`   | sim                         | `bl-table-row-button` — `<button>` nativo: aceita `ref` e `aria-expanded`                    |
| `Cell`        | sim                         | `bl-table-cell`                                                                              |
| `GroupHeader` | sim                         | `bl-table-group-header` — título de um grupo, no começo de um `Body`                         |
| `Loading`     | sim                         | `bl-table-loading`                                                                           |
| `Empty`       | sim                         | `bl-table-empty` — recebe um EmptyState                                                      |

### Props

| Nome                                  | Valores              | Default   | Data-attribute          |
| ------------------------------------- | -------------------- | --------- | ----------------------- |
| `density` (em `Root`)                 | `default`, `compact` | `default` | `data-bl-density`       |
| `stacked` (em `Root`)                 | `false`, `true`      | `false`   | `data-bl-stacked`       |
| `stickyHeader` (em `Root`)            | `false`, `true`      | `false`   | `data-bl-sticky-header` |
| `align` (em `Head, RowHeader e Cell`) | `start`, `end`       | `start`   | `data-bl-align`         |
| `selected` (em `Row`)                 | `false`, `true`      | `false`   | `data-bl-selected`      |

#### Quando usar cada `density`

| Valor     | Quando usar                                                                  |
| --------- | ---------------------------------------------------------------------------- |
| `default` | Leitura comum, com espaço entre as linhas.                                   |
| `compact` | Muitas linhas para comparar de uma vez. No toque, a linha continua com 44px. |

#### Quando usar cada `stacked`

| Valor   | Quando usar                                                     |
| ------- | --------------------------------------------------------------- |
| `false` | Sem espaço, a tabela rola para o lado, dentro da própria caixa. |
| `true`  | Com menos de 640px para a tabela, cada linha vira um cartão.    |

#### Quando usar cada `stickyHeader`

| Valor   | Quando usar                                                |
| ------- | ---------------------------------------------------------- |
| `false` | O cabeçalho sobe com a página.                             |
| `true`  | O cabeçalho fica à vista em tabelas mais altas que a tela. |

#### Quando usar cada `align`

| Valor   | Quando usar                                       |
| ------- | ------------------------------------------------- |
| `start` | Texto.                                            |
| `end`   | Números: os algarismos ficam um embaixo do outro. |

#### Quando usar cada `selected`

| Valor   | Quando usar                                                     |
| ------- | --------------------------------------------------------------- |
| `false` | Linha comum.                                                    |
| `true`  | A linha aberta ou escolhida: ganha fundo e uma barra no começo. |

### Estados

- `hover`
- `pressed`
- `focus-visible`
- `selected`

### Tokens consumidos

| Token                  | Origem                                              |
| ---------------------- | --------------------------------------------------- |
| `font.sans`            | `tokens/primitives.json`                            |
| `font-size.md`         | `tokens/primitives.json`                            |
| `line-height.normal`   | `tokens/primitives.json`                            |
| `focus-ring.width`     | `tokens/primitives.json`                            |
| `focus-ring.offset`    | `tokens/primitives.json`                            |
| `space.3`              | `tokens/primitives.json`                            |
| `font-weight.semibold` | `tokens/primitives.json`                            |
| `space.2`              | `tokens/primitives.json`                            |
| `size.control-lg`      | `tokens/primitives.json`                            |
| `font-size.sm`         | `tokens/primitives.json`                            |
| `font-weight.medium`   | `tokens/primitives.json`                            |
| `space.5`              | `tokens/primitives.json`                            |
| `layer.header`         | `tokens/primitives.json`                            |
| `space.8`              | `tokens/primitives.json`                            |
| `space.1`              | `tokens/primitives.json`                            |
| `size.control-md`      | `tokens/primitives.json`                            |
| `duration.fast`        | `tokens/primitives.json`                            |
| `easing.standard`      | `tokens/primitives.json`                            |
| `radius.md`            | `tokens/primitives.json`                            |
| `color.text`           | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.accent`         | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.border`         | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.text-muted`     | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.bg`             | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.bg-subtle`      | `tokens/semantic.light.json (e semantic.dark.json)` |
