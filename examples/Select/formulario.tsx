import { useState, type FormEvent } from 'react'
import { Button, Field, Select, Stack } from 'baseline-ui'

const areas = { financeiro: 'Financeiro', suporte: 'Suporte', vendas: 'Vendas' }

export default function AreaDoPedido() {
  const [erro, setErro] = useState(false)

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    setErro(!new FormData(evento.currentTarget).get('area'))
  }

  return (
    <form onSubmit={enviar} noValidate>
      <Stack gap={4}>
        <Field.Root name="area" invalid={erro}>
          <Select.Root items={areas} onValueChange={() => setErro(false)}>
            <Select.Label>Área</Select.Label>
            <Select.Trigger placeholder="Escolha uma área" />
            <Select.Popup>
              {Object.entries(areas).map(([valor, texto]) => (
                <Select.Item key={valor} value={valor}>
                  {texto}
                </Select.Item>
              ))}
            </Select.Popup>
          </Select.Root>
          <Field.Error match={erro}>Escolha a área que vai atender.</Field.Error>
        </Field.Root>
        <Stack direction="row">
          <Button type="submit">Enviar</Button>
        </Stack>
      </Stack>
    </form>
  )
}
