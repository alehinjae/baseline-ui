import { Card, Checkbox, PanelLayout, Stack, Text } from 'baseline-ui'

export default function ListaComFiltros() {
  return (
    <PanelLayout
      panelLabel="Filtros"
      panel={
        <Stack gap={1}>
          <Checkbox defaultChecked>Aberto</Checkbox>
          <Checkbox>Em andamento</Checkbox>
          <Checkbox>Concluído</Checkbox>
        </Stack>
      }
    >
      <Stack gap={3}>
        <Card>
          <Text>Trocar a lâmpada do corredor</Text>
        </Card>
        <Card>
          <Text>Revisar o contrato de limpeza</Text>
        </Card>
      </Stack>
    </PanelLayout>
  )
}
