import { Button, Dialog } from 'baseline-ui'
import { LONG_PHRASE, LONG_WORD } from '../../test/long-content'

export default function DialogStress() {
  return (
    <Dialog.Root defaultOpen>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup>
          <Dialog.Title>Remover {LONG_WORD}?</Dialog.Title>
          <Dialog.Description>
            {LONG_PHRASE} {LONG_WORD}
          </Dialog.Description>
          <Dialog.Actions>
            {/* três ações não cabem numa linha de 238px: precisam descer */}
            <Dialog.Close render={<Button variant="ghost" />}>Cancelar</Dialog.Close>
            <Dialog.Close render={<Button variant="outline" />}>Suspender</Dialog.Close>
            <Dialog.Close render={<Button variant="danger" />}>Remover</Dialog.Close>
          </Dialog.Actions>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
