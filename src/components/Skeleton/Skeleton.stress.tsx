import { Skeleton, Stack, Text } from 'baseline-ui'
import { LONG_WORD } from '../../test/long-content'

// ao lado do conteúdo que chega primeiro, o Skeleton não alarga a página
export default function SkeletonStress() {
  return (
    <Stack>
      <Text>{LONG_WORD}</Text>
      <Skeleton />
      <Skeleton variant="block" />
    </Stack>
  )
}
