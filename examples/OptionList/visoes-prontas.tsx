import { OptionList, Stack, Text } from 'baseline-ui'
import { useState } from 'react'

const visoes = [
  'Entregas de hoje',
  'Atrasadas há mais de dois dias',
  'Sem responsável definido',
  'Concluídas nesta semana',
]

export default function VisoesProntas() {
  const [atual, setAtual] = useState(visoes[1])
  return (
    <Stack gap={2}>
      <Text as="span" variant="h4" id="visoes">
        Visões prontas
      </Text>
      <OptionList.Root aria-labelledby="visoes">
        {visoes.map((visao) => (
          <OptionList.Item key={visao} selected={visao === atual} onClick={() => setAtual(visao)}>
            {visao}
          </OptionList.Item>
        ))}
      </OptionList.Root>
    </Stack>
  )
}
