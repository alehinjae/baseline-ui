import { Stack, Text } from 'baseline-ui'

export default function Hierarquia() {
  return (
    <Stack gap={5}>
      <Text variant="h1">Relatório do mês</Text>
      <Stack gap={2}>
        {/* visual de h3, mas h2 no documento: a ordem dos títulos não pula nível */}
        <Text variant="h3" as="h2">
          Vendas
        </Text>
        <Text>O total cresceu 12% em relação ao mês anterior.</Text>
        <Text variant="muted-sm">Atualizado hoje às 9h</Text>
      </Stack>
    </Stack>
  )
}
