import { Button, Section, Text } from 'baseline-ui'

export default function Configuracoes() {
  return (
    <div>
      <Section
        title="Equipe"
        titleAs="h3"
        description="Quem pode editar este projeto."
        actions={
          <Button variant="outline" size="sm">
            Convidar
          </Button>
        }
      >
        <Text>Ana Prado e Caio Reis</Text>
      </Section>
      <Section title="Cobrança" titleAs="h3">
        <Text>Próxima fatura em 5 de março.</Text>
      </Section>
    </div>
  )
}
