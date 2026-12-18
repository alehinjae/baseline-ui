import { useState } from 'react'
import { Button, Dialog } from 'baseline-ui'

export default function ConfirmarExclusao() {
  const [aberto, setAberto] = useState(false)

  return (
    // disablePointerDismissal: clicar fora não descarta uma decisão importante
    <Dialog.Root open={aberto} onOpenChange={setAberto} disablePointerDismissal>
      <Dialog.Trigger render={<Button variant="danger" />}>Excluir projeto</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup>
          <Dialog.Title>Excluir o projeto?</Dialog.Title>
          <Dialog.Description>Os arquivos serão apagados e não voltam mais.</Dialog.Description>
          <Dialog.Actions>
            <Dialog.Close render={<Button variant="ghost" />}>Cancelar</Dialog.Close>
            <Button variant="danger" onClick={() => setAberto(false)}>
              Excluir projeto
            </Button>
          </Dialog.Actions>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
