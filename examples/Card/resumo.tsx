import { Badge, Button, Card, Stack, Text } from 'baseline-ui'

export default function ResumoDoProjeto() {
  return (
    <Card>
      <Stack gap={3} align="start">
        <Badge variant="blue">Vídeo</Badge>
        <Stack gap={1}>
          <Text variant="h3">Campanha de verão</Text>
          <Text variant="muted-md">Três peças para revisar até sexta.</Text>
        </Stack>
        <Button variant="outline" size="sm">
          Revisar peças
        </Button>
      </Stack>
    </Card>
  )
}
