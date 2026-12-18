import { AppShell, Button, PageHeader, Stack, Text } from 'baseline-ui'

export default function Aplicativo() {
  return (
    <AppShell
      header={
        <Stack direction="row" align="center" justify="between" gap={3} wrap>
          <Text as="span" variant="h4">
            Agenda
          </Text>
          <Button variant="ghost" size="sm">
            Minha conta
          </Button>
        </Stack>
      }
      footer={<Text variant="muted-sm">Versão 2.4</Text>}
    >
      <PageHeader title="Hoje" description="3 compromissos" />
    </AppShell>
  )
}
