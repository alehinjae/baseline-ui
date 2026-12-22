import { Badge, Button, EmptyState, Stack, Table } from 'baseline-ui'
import { LONG_PHRASE, LONG_WORD } from '../../test/long-content'

// em cartões, tudo quebra dentro do cartão; sem `stacked`, a caixa rola por dentro
function Linhas({ stacked = false }: { stacked?: boolean }) {
  return (
    <Table.Root caption={LONG_PHRASE} stacked={stacked} stickyHeader>
      <Table.Header>
        <Table.Row>
          <Table.Head>Pessoa</Table.Head>
          <Table.Head>{LONG_PHRASE}</Table.Head>
          <Table.Head align="end">Valor</Table.Head>
          <Table.Head labelHidden>Ações</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        <Table.GroupHeader columns={4}>{LONG_PHRASE}</Table.GroupHeader>
        <Table.Row onAction={() => {}} selected>
          <Table.RowHeader>
            <Table.RowButton>{LONG_WORD}</Table.RowButton>
          </Table.RowHeader>
          <Table.Cell label={LONG_PHRASE}>{LONG_WORD}</Table.Cell>
          <Table.Cell label="Valor" align="end">
            <span data-one-line>R$ 1.250,00</span>
          </Table.Cell>
          <Table.Cell>
            <Button variant="outline">Baixar</Button>
          </Table.Cell>
        </Table.Row>
        <Table.Row onAction={() => {}}>
          <Table.RowHeader>
            <Table.RowButton>{LONG_PHRASE}</Table.RowButton>
            {/* com uma segunda linha, o texto não pode encostar na borda */}
            <span>{LONG_WORD}</span>
          </Table.RowHeader>
          <Table.Cell label="Situação">
            <Badge>{LONG_PHRASE}</Badge>
          </Table.Cell>
          <Table.Cell label="Valor" align="end">
            {LONG_WORD}
          </Table.Cell>
          <Table.Cell>{LONG_WORD}</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table.Root>
  )
}

export default function TableStress() {
  return (
    <Stack gap={6}>
      <Linhas stacked />
      <Linhas />
      <Table.Root caption={LONG_WORD} density="compact" stacked>
        <Table.Loading columns={4} rows={2} label={LONG_PHRASE} />
      </Table.Root>
      <Table.Root aria-label="Sem resultado" stacked>
        <Table.Empty columns={4}>
          <EmptyState title={LONG_WORD}>{LONG_PHRASE}</EmptyState>
        </Table.Empty>
      </Table.Root>
    </Stack>
  )
}
