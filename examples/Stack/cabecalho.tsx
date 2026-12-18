import { Button, Stack, Text } from 'baseline-ui'

export default function CabecalhoDaPagina() {
  return (
    <Stack direction="row" align="center" justify="between" wrap>
      <Stack gap={1}>
        <Text variant="h1">Projetos</Text>
        <Text variant="muted-md">12 ativos</Text>
      </Stack>
      <Button>Novo projeto</Button>
    </Stack>
  )
}
