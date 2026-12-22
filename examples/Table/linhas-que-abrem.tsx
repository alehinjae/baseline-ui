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
