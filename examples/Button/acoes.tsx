import { Button, Stack } from 'baseline-ui'

export default function Acoes() {
  return (
    <Stack direction="row" gap={2} justify="end">
      <Button variant="ghost">Cancelar</Button>
      <Button variant="outline">Salvar rascunho</Button>
      <Button>Publicar</Button>
    </Stack>
  )
}
