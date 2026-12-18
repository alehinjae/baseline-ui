import { Progress, Stack, Text } from 'baseline-ui'

export default function EnvioDeArquivos() {
  return (
    <Progress.Root value={60}>
      <Stack gap={2}>
        <Stack direction="row" justify="between" align="baseline">
          <Progress.Label>
            <Text as="span">Enviando arquivos</Text>
          </Progress.Label>
          <Text as="span" variant="muted-md">
            <Progress.Value />
          </Text>
        </Stack>
        <Progress.Track>
          <Progress.Indicator />
        </Progress.Track>
      </Stack>
    </Progress.Root>
  )
}
