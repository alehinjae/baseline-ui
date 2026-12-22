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
