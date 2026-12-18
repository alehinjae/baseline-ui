import { Stack, Tabs, Text } from 'baseline-ui'

export default function SecoesDaConta() {
  return (
    <Tabs.Root defaultValue="perfil">
      <Stack gap={3}>
        <Tabs.List aria-label="Seções da conta">
          <Tabs.Tab value="perfil">Perfil</Tabs.Tab>
          <Tabs.Tab value="cobranca">Cobrança</Tabs.Tab>
          <Tabs.Tab value="equipe">Equipe</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="perfil">
          <Text>Nome, foto e contato.</Text>
        </Tabs.Panel>
        <Tabs.Panel value="cobranca">
          <Text>Plano e forma de pagamento.</Text>
        </Tabs.Panel>
        <Tabs.Panel value="equipe">
          <Text>Pessoas com acesso à conta.</Text>
        </Tabs.Panel>
      </Stack>
    </Tabs.Root>
  )
}
