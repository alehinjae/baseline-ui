import { Card, Carousel, Text } from 'baseline-ui'

const aulas = ['Desenho', 'Cerâmica', 'Marcenaria', 'Fotografia', 'Bordado', 'Gravura']

export default function Faixa() {
  return (
    <Carousel aria-label="Aulas desta semana" layout="strip">
      {aulas.map((aula) => (
        <Card key={aula} style={{ width: 200, height: 120, boxSizing: 'border-box' }}>
          <Text>{aula}</Text>
        </Card>
      ))}
    </Carousel>
  )
}
