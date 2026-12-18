import { Stack, ToggleGroup } from 'baseline-ui'
import { LONG_PHRASE, LONG_WORD } from '../../test/long-content'

export default function ToggleGroupStress() {
  return (
    <Stack>
      <ToggleGroup.Root aria-label="Soltos" defaultValue={['a']}>
        <ToggleGroup.Item value="a">{LONG_WORD}</ToggleGroup.Item>
        <ToggleGroup.Item value="b">{LONG_PHRASE}</ToggleGroup.Item>
        <ToggleGroup.Item value="c">
          <span data-one-line>Não</span>
        </ToggleGroup.Item>
      </ToggleGroup.Root>
      <ToggleGroup.Root attached aria-label="Colados" defaultValue={['1']}>
        <ToggleGroup.Item value="1">Todos</ToggleGroup.Item>
        <ToggleGroup.Item value="2">Em andamento</ToggleGroup.Item>
        <ToggleGroup.Item value="3">Arquivados</ToggleGroup.Item>
      </ToggleGroup.Root>
    </Stack>
  )
}
