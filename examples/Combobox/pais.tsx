import { Combobox, Field } from 'baseline-ui'

const paises = ['Angola', 'Argentina', 'Brasil', 'Cabo Verde', 'Chile', 'Moçambique', 'Portugal']

export default function Pais() {
  return (
    <Field.Root>
      <Field.Label>País</Field.Label>
      <Combobox.Root items={paises}>
        <Combobox.Input placeholder="Digite para procurar" />
        <Combobox.Popup empty="Nenhum país com esse nome.">
          {(pais: string) => (
            <Combobox.Item key={pais} value={pais}>
              {pais}
            </Combobox.Item>
          )}
        </Combobox.Popup>
      </Combobox.Root>
    </Field.Root>
  )
}
