import { Card, Grid, Text } from 'baseline-ui'

export default function GradeResponsiva() {
  return (
    // cabem quantas colunas de 240px o espaço permitir, sem media query
    <Grid style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))' }}>
      {['Vídeo', 'Carrossel', 'Foto', 'Texto'].map((formato) => (
        <Card key={formato}>
          <Text>{formato}</Text>
        </Card>
      ))}
    </Grid>
  )
}
