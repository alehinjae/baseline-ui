import { useState } from 'react'
import { Checkbox, Stack, Text } from 'baseline-ui'

const canais = ['E-mail', 'Mensagem', 'Telefone']

export default function Canais() {
  const [ligados, setLigados] = useState(['E-mail'])

  return (
    <Stack gap={1} role="group" aria-labelledby="canais">
      <Text as="span" variant="h4" id="canais">
        Como avisar
      </Text>
      <Checkbox
        checked={ligados.length === canais.length}
        indeterminate={ligados.length > 0 && ligados.length < canais.length}
        onCheckedChange={(todos) => setLigados(todos ? canais : [])}
      >
        Todos
      </Checkbox>
      {canais.map((canal) => (
        <Checkbox
          key={canal}
          checked={ligados.includes(canal)}
          onCheckedChange={(sim) =>
            setLigados(sim ? [...ligados, canal] : ligados.filter((c) => c !== canal))
          }
        >
          {canal}
        </Checkbox>
      ))}
    </Stack>
  )
}
