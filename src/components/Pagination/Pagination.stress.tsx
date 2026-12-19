import { Pagination } from 'baseline-ui'
import { LONG_PHRASE } from '../../test/long-content'

export default function PaginationStress() {
  return (
    <Pagination
      page={1234}
      pageCount={98765}
      onPageChange={() => {}}
      previousLabel={LONG_PHRASE}
      nextLabel="Próxima página"
    />
  )
}
