import { Tabs, Text } from 'baseline-ui'
import { LONG_PHRASE, LONG_WORD } from '../../test/long-content'

const tabs = ['Perfil', 'Cobrança', 'Equipe', 'Integrações', 'Segurança', LONG_PHRASE]

export default function TabsStress() {
  return (
    <Tabs.Root defaultValue="Perfil">
      <Tabs.List aria-label="Configurações">
        {tabs.map((tab) => (
          <Tabs.Tab key={tab} value={tab}>
            {tab}
          </Tabs.Tab>
        ))}
      </Tabs.List>
      {tabs.map((tab) => (
        <Tabs.Panel key={tab} value={tab}>
          <Text>{LONG_WORD}</Text>
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  )
}
