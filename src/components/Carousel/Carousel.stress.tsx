import { Card, Carousel } from 'baseline-ui'
import { LONG_PHRASE, LONG_WORD } from '../../test/long-content'

export default function CarouselStress() {
  return (
    <>
      <Carousel aria-label="Avaliações" defaultIndex={1}>
        <Card>Um</Card>
        <Card>
          {LONG_PHRASE} {LONG_WORD}
        </Card>
        <Card>Três</Card>
      </Carousel>
      <Carousel aria-label="Recentes" layout="strip" defaultIndex={1}>
        <Card>{LONG_PHRASE}</Card>
        <Card>{LONG_WORD}</Card>
        <Card>{LONG_PHRASE}</Card>
      </Carousel>
    </>
  )
}
