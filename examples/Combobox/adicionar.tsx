import { useState } from 'react'
import { Combobox, Field, Stack, Text } from 'baseline-ui'

interface Pessoa {
  id: string
  nome: string
  equipe: string
}
const pessoas: Pessoa[] = [
  { id: 'ana', nome: 'Ana Prado', equipe: 'Design' },
  { id: 'caio', nome: 'Caio Reis', equipe: 'Suporte' },
  { id: 'lia', nome: 'Lia Moura', equipe: 'Design' },
]

export default function Adicionar() {
  const [texto, setTexto] = useState('')
  const [escolhidas, setEscolhidas] = useState<Pessoa[]>([])
  const restantes = pessoas.filter((p) => !escolhidas.includes(p))

  return (
    <Stack gap={3}>
      <Field.Root>
        <Field.Label>Adicionar pessoa</Field.Label>
        {/* value={null}: escolher soma à lista e limpa o campo, pronto para a próxima */}
        <Combobox.Root
          items={restantes}
          itemToStringLabel={(p: Pessoa) => p.nome}
          value={null}
          inputValue={texto}
          onInputValueChange={setTexto}
          onValueChange={(pessoa: Pessoa | null) => {
            if (!pessoa) return
            setEscolhidas([...escolhidas, pessoa])
            setTexto('')
          }}
          autoHighlight
        >
          <Combobox.Input placeholder="Nome" />
          <Combobox.Popup empty="Ninguém com esse nome.">
            {(p: Pessoa) => (
              <Combobox.Item key={p.id} value={p} detail={p.equipe}>
                {p.nome}
              </Combobox.Item>
            )}
          </Combobox.Popup>
        </Combobox.Root>
      </Field.Root>
      <Text role="status">
        {escolhidas.length
          ? `Na equipe: ${escolhidas.map((p) => p.nome).join(', ')}`
          : 'Ninguém ainda.'}
      </Text>
    </Stack>
  )
}
