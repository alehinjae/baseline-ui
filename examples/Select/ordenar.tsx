import { Field, Select } from 'baseline-ui'

const ordens = { recentes: 'Mais recentes', antigos: 'Mais antigos', nome: 'Nome, de A a Z' }

export default function Ordenar() {
  return (
    <Field.Root>
      <Select.Root items={ordens} defaultValue="recentes">
        <Select.Label>Ordenar por</Select.Label>
        <Select.Trigger />
        <Select.Popup>
          {Object.entries(ordens).map(([valor, texto]) => (
            <Select.Item key={valor} value={valor}>
              {texto}
            </Select.Item>
          ))}
        </Select.Popup>
      </Select.Root>
    </Field.Root>
  )
}
