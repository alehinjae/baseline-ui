import { useState } from 'react'
import { Button, Checkbox, Drawer, Stack } from 'baseline-ui'

const situacoes = ['Aberto', 'Em andamento', 'Concluído']

export default function Filtros() {
  const [marcadas, setMarcadas] = useState(['Aberto'])

  return (
    <Drawer.Root>
      <Drawer.Trigger render={<Button variant="outline" />}>
        Filtros ({marcadas.length})
      </Drawer.Trigger>
      <Drawer.Popup>
        <Drawer.Title>Filtros</Drawer.Title>
        <Drawer.Body>
          <Stack gap={1} role="group" aria-label="Situação">
            {situacoes.map((situacao) => (
              <Checkbox
                key={situacao}
                checked={marcadas.includes(situacao)}
                onCheckedChange={(sim) =>
                  setMarcadas(
                    sim ? [...marcadas, situacao] : marcadas.filter((s) => s !== situacao),
                  )
                }
              >
                {situacao}
              </Checkbox>
            ))}
          </Stack>
        </Drawer.Body>
        <Drawer.Actions>
          <Button variant="ghost" onClick={() => setMarcadas([])}>
            Limpar
          </Button>
          <Drawer.Close render={<Button />}>Ver resultados</Drawer.Close>
        </Drawer.Actions>
      </Drawer.Popup>
    </Drawer.Root>
  )
}
