import { Button, Popover } from 'baseline-ui'
import { LONG_PHRASE, LONG_WORD } from '../../test/long-content'

export default function PopoverStress() {
  return (
    <Popover.Root defaultOpen>
      <Popover.Trigger render={<Button variant="outline" />}>Detalhes</Popover.Trigger>
      <Popover.Popup>
        <Popover.Title>{LONG_WORD}</Popover.Title>
        <Popover.Description>{LONG_PHRASE}</Popover.Description>
      </Popover.Popup>
    </Popover.Root>
  )
}
