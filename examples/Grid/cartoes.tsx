import { Card, Grid, Text } from 'baseline-ui'

export default function Cartoes() {
  return (
    <Grid cols={3}>
      {['Vídeo', 'Carrossel', 'Foto'].map((formato) => (
        <Card key={formato}>
          <Text>{formato}</Text>
        </Card>
      ))}
    </Grid>
  )
}
