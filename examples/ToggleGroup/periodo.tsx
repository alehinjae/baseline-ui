import { ToggleGroup } from 'baseline-ui'

export default function Periodo() {
  return (
    <ToggleGroup.Root attached aria-label="Período" defaultValue={['semana']}>
      <ToggleGroup.Item value="dia">Dia</ToggleGroup.Item>
      <ToggleGroup.Item value="semana">Semana</ToggleGroup.Item>
      <ToggleGroup.Item value="mes">Mês</ToggleGroup.Item>
    </ToggleGroup.Root>
  )
}
