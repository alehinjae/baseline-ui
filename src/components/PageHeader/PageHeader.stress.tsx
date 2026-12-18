import { Button, PageHeader } from 'baseline-ui'
import { LONG_PHRASE, LONG_WORD } from '../../test/long-content'

export default function PageHeaderStress() {
  return (
    <PageHeader
      title={LONG_WORD}
      description={LONG_PHRASE}
      actions={
        <>
          <Button variant="outline">{LONG_PHRASE}</Button>
          <Button>Novo</Button>
        </>
      }
    />
  )
}
