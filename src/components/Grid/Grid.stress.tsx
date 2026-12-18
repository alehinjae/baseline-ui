import { Card, Grid, Text } from 'baseline-ui'
import { LONG_PHRASE, LONG_WORD } from '../../test/long-content'

export default function GridStress() {
  return (
    <Grid cols={2} gap={3}>
      <Card>
        <Text>{LONG_WORD}</Text>
      </Card>
      <Card>
        <Text>{LONG_PHRASE}</Text>
      </Card>
      <Text>{LONG_WORD}</Text>
      <Text>{LONG_PHRASE}</Text>
    </Grid>
  )
}
