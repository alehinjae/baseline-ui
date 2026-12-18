import { Accordion, Card, Text } from 'baseline-ui'

const perguntas = [
  {
    id: 'cancelar',
    titulo: 'Posso cancelar quando quiser?',
    resposta: 'Pode. O acesso continua até o fim do período já pago.',
  },
  {
    id: 'equipe',
    titulo: 'Quantas pessoas posso convidar?',
    resposta: 'Até cinco no plano básico, sem limite nos demais.',
  },
]

export default function PerguntasFrequentes() {
  return (
    <Card padding="none">
      <Accordion.Root multiple>
        {perguntas.map(({ id, titulo, resposta }) => (
          <Accordion.Item key={id} value={id}>
            <Accordion.Header>
              <Accordion.Trigger>{titulo}</Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel>
              {/* o respiro fica num filho: padding no Panel quebra a animação de altura */}
              <div style={{ padding: 'var(--bl-space-4)' }}>
                <Text>{resposta}</Text>
              </div>
            </Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </Card>
  )
}
