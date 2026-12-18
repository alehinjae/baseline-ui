import { Spinner, Stack, Text } from 'baseline-ui'

export default function CarregandoLista() {
  return (
    <Stack direction="row" gap={2} align="center">
      {/* sem texto ao lado, use label="Carregando projetos" no lugar de aria-hidden */}
      <Spinner size="sm" aria-hidden="true" />
      <Text as="span" role="status">
        Carregando projetos…
      </Text>
    </Stack>
  )
}
