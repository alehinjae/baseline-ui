import { Button, Stack, type ButtonSize, type ButtonVariant } from 'baseline-ui'
import { LONG_PHRASE } from '../../test/long-content'

const variants: ButtonVariant[] = ['solid', 'outline', 'ghost', 'danger']
const sizes: ButtonSize[] = ['sm', 'md', 'lg']

export default function ButtonStress() {
  return (
    <Stack gap={4} align="start">
      {variants.map((variant) => (
        <Button key={variant} variant={variant}>
          {LONG_PHRASE}
        </Button>
      ))}
      {sizes.map((size) => (
        <Button key={size} size={size}>
          {LONG_PHRASE}
        </Button>
      ))}
    </Stack>
  )
}
