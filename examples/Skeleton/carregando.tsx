import { Card, Skeleton, Stack } from 'baseline-ui'

export default function Carregando() {
  return (
    <Card aria-busy="true" role="group" aria-label="Últimas mensagens">
      <Stack gap={3}>
        <Skeleton variant="block" />
        <Skeleton />
        <Skeleton />
      </Stack>
    </Card>
  )
}
