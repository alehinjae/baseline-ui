import { InlineButton, Popover, Text } from 'baseline-ui'

export default function FonteDoDado() {
  return (
    <Text>
      As entregas no prazo subiram para 94% em novembro.{' '}
      <Popover.Root>
        <Popover.Trigger render={<InlineButton aria-label="Fonte: Relatório mensal" />}>
          Relatório mensal
        </Popover.Trigger>
        <Popover.Popup>
          <Popover.Title>Relatório mensal</Popover.Title>
          <Popover.Description>
            Conta os pedidos entregues até a data prometida, de 1 a 30 de novembro.
          </Popover.Description>
        </Popover.Popup>
      </Popover.Root>
    </Text>
  )
}
