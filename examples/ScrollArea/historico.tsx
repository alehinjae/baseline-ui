import { useState } from 'react'
import { Button, ScrollArea, Stack, Text } from 'baseline-ui'

const inicio = ['Pedido criado', 'Pagamento aprovado', 'Separando os itens']

export default function Historico() {
  const [eventos, setEventos] = useState(inicio)

  return (
    <Stack gap={3} align="start">
      {/* a altura fica na caixa de fora; quando a lista passa dela, a barra avisa */}
      <ScrollArea aria-label="Histórico do pedido" role="region" style={{ maxHeight: 160 }}>
        <Stack gap={2}>
          {eventos.map((evento, i) => (
            <Text key={i}>{evento}</Text>
          ))}
        </Stack>
      </ScrollArea>
      <Button
        variant="outline"
        onClick={() => setEventos((atual) => [...atual, `Atualização ${atual.length + 1}`])}
      >
        Adicionar atualização
      </Button>
    </Stack>
  )
}
