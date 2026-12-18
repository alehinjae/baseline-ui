import { Badge, Stack } from 'baseline-ui'

export default function Categorias() {
  return (
    <Stack direction="row" gap={2} wrap>
      <Badge variant="category-1">Vídeo</Badge>
      <Badge variant="category-3">Texto</Badge>
      <Badge>Rascunho</Badge>
    </Stack>
  )
}
