import { useState, type FormEvent } from 'react'
import { Button, Dialog, Field, Stack } from 'baseline-ui'

export default function RenomearProjeto() {
  const [aberto, setAberto] = useState(false)

  function salvar(evento: FormEvent) {
    evento.preventDefault()
    // só fecha depois que o envio deu certo
    setAberto(false)
  }

  return (
    <Dialog.Root open={aberto} onOpenChange={setAberto}>
      <Dialog.Trigger render={<Button variant="outline" />}>Renomear</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup>
          <Dialog.Title>Renomear projeto</Dialog.Title>
          <form onSubmit={salvar}>
            <Stack gap={4}>
              <Field.Root name="nome">
                <Field.Label>Nome</Field.Label>
                <Field.Control required defaultValue="Campanha de verão" />
              </Field.Root>
              <Dialog.Actions>
                <Dialog.Close render={<Button variant="ghost" />}>Cancelar</Dialog.Close>
                <Button type="submit">Salvar</Button>
              </Dialog.Actions>
            </Stack>
          </form>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
