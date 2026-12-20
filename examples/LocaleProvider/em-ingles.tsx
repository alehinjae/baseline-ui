import { useState } from 'react'
import { LocaleProvider, Pagination, Spinner, Stack } from 'baseline-ui'

export default function EmIngles() {
  const [pagina, setPagina] = useState(1)

  return (
    // uma vez, em volta do produto inteiro
    <LocaleProvider locale="en">
      <Stack gap={4} align="start">
        <Spinner />
        {/* com mais de uma paginação na tela, cada uma ganha o próprio nome */}
        <Pagination
          aria-label="Search results"
          page={pagina}
          pageCount={5}
          onPageChange={setPagina}
        />
      </Stack>
    </LocaleProvider>
  )
}
