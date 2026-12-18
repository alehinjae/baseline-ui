import { useState } from 'react'
import { Button, Chip, Stack } from 'baseline-ui'

const todos = ['Design', 'Aberto', 'Este mês']

export default function FiltrosAtivos() {
  const [filtros, setFiltros] = useState(todos)

  return (
    <Stack direction="row" gap={2} wrap role="group" aria-label="Filtros ativos">
      {filtros.map((filtro) => (
        <Chip key={filtro} onRemove={() => setFiltros(filtros.filter((f) => f !== filtro))}>
          {filtro}
        </Chip>
      ))}
      {filtros.length === 0 && (
        <Button variant="ghost" size="sm" onClick={() => setFiltros(todos)}>
          Desfazer
        </Button>
      )}
    </Stack>
  )
}
