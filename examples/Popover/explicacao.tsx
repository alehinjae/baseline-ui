import { Button, Popover, Stack, Text } from 'baseline-ui'

export default function Explicacao() {
  return (
    <Stack direction="row" gap={2} align="center">
      <Text>Prazo estimado: 3 a 5 dias</Text>
      <Popover.Root>
        <Popover.Trigger openOnHover render={<Button variant="ghost" size="sm" />}>
          Como calculamos
        </Popover.Trigger>
        <Popover.Popup>
          <Popover.Title>Prazo estimado</Popover.Title>
          <Popover.Description>
            É a média dos últimos 30 pedidos para a mesma região.
          </Popover.Description>
        </Popover.Popup>
      </Popover.Root>
    </Stack>
  )
}
