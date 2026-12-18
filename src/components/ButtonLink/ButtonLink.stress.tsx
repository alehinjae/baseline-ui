import { ButtonLink, Stack } from 'baseline-ui'
import { LONG_PHRASE } from '../../test/long-content'

export default function ButtonLinkStress() {
  return (
    <Stack gap={4} align="start">
      <ButtonLink href="#destino">{LONG_PHRASE}</ButtonLink>
      <ButtonLink href="#destino" variant="outline">
        {LONG_PHRASE}
      </ButtonLink>
    </Stack>
  )
}
