import { Button, Drawer } from 'baseline-ui'
import { LONG_PHRASE, LONG_WORD } from '../../test/long-content'

export default function DrawerStress() {
  return (
    <Drawer.Root defaultOpen>
      <Drawer.Popup>
        <Drawer.Title>Editar {LONG_WORD}</Drawer.Title>
        <Drawer.Body>
          {LONG_PHRASE} {LONG_WORD}
        </Drawer.Body>
        <Drawer.Actions>
          <Drawer.Close render={<Button variant="ghost" />}>Cancelar</Drawer.Close>
          <Drawer.Close render={<Button variant="outline" />}>Limpar tudo</Drawer.Close>
          <Button>Ver 1.234 resultados</Button>
        </Drawer.Actions>
      </Drawer.Popup>
    </Drawer.Root>
  )
}
