import { Card, Stack, Text } from 'baseline-ui'

export default function CartaoClicavel() {
  return (
    // quem recebe foco e clique é o <a>; interactive só cuida do visual
    <a
      href="/projetos/campanha-de-verao"
      style={{ display: 'block', color: 'inherit', textDecoration: 'none' }}
    >
      <Card interactive>
        <Stack gap={1}>
          <Text variant="h3">Campanha de verão</Text>
          <Text variant="muted-md">Três peças para revisar</Text>
        </Stack>
      </Card>
    </a>
  )
}
