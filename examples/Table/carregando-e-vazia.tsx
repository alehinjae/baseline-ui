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
