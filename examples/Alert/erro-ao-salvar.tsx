import { Alert, Button, Stack, Text } from 'baseline-ui'

export default function ErroAoSalvar() {
  return (
    <Stack gap={3} align="start">
      <Alert variant="danger" title="Não foi possível salvar">
        A conexão caiu. Suas alterações continuam nesta página.
      </Alert>
      <Button variant="outline">Tentar de novo</Button>
      <Text variant="muted-sm">Última versão salva às 14h02</Text>
    </Stack>
  )
}
