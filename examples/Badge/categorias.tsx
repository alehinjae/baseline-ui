import { Badge, Stack } from 'baseline-ui'

export default function Categorias() {
  return (
    <Stack direction="row" gap={2} wrap>
      <Badge variant="blue">Vídeo</Badge>
      <Badge variant="purple">Carrossel</Badge>
      <Badge>Rascunho</Badge>
    </Stack>
  )
}
