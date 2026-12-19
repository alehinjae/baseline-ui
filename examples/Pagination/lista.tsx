import { useState } from 'react'
import { Pagination } from 'baseline-ui'

export default function Lista() {
  const [pagina, setPagina] = useState(2)
  return <Pagination page={pagina} pageCount={8} onPageChange={setPagina} />
}
