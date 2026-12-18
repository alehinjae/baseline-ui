import { Button, EmptyState } from 'baseline-ui'

export default function SemResultado() {
  return (
    <EmptyState
      title="Nenhum pedido com esses filtros"
      titleAs="h4"
      action={<Button variant="outline">Tirar o filtro de data</Button>}
    >
      Há 12 pedidos fora do período escolhido.
    </EmptyState>
  )
}
