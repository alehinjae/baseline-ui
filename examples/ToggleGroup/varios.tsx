import { Stack, Text, ToggleGroup } from 'baseline-ui'

export default function Turnos() {
  return (
    <Stack gap={2}>
      <Text as="span" variant="h4" id="turnos">
        Turnos
      </Text>
      <ToggleGroup.Root multiple aria-labelledby="turnos" defaultValue={['manha', 'tarde']}>
        <ToggleGroup.Item value="manha">Manhã</ToggleGroup.Item>
        <ToggleGroup.Item value="tarde">Tarde</ToggleGroup.Item>
        <ToggleGroup.Item value="noite">Noite</ToggleGroup.Item>
        <ToggleGroup.Item value="madrugada">Madrugada</ToggleGroup.Item>
      </ToggleGroup.Root>
    </Stack>
  )
}
