import { ButtonLink, Stack } from 'baseline-ui'

export default function Navegacao() {
  return (
    <Stack direction="row" gap={2}>
      <ButtonLink href="/planos">Ver planos</ButtonLink>
      <ButtonLink href="/contato" variant="outline">
        Falar com a equipe
      </ButtonLink>
    </Stack>
  )
}
