import { Chip, LocaleProvider, Pagination, Spinner } from 'baseline-ui'
import { LONG_PHRASE, LONG_WORD } from '../../test/long-content'

// textos prontos longos, de um idioma com palavras maiores, não podem passar da tela
export default function LocaleProviderStress() {
  return (
    <LocaleProvider
      locale="en"
      texts={{
        chip: { remove: LONG_PHRASE },
        pagination: { previous: LONG_WORD, next: LONG_PHRASE, status: () => LONG_WORD },
        spinner: { label: LONG_PHRASE },
      }}
    >
      <Spinner />
      <Chip onRemove={() => {}}>{LONG_WORD}</Chip>
      <Pagination page={2} pageCount={5} onPageChange={() => {}} />
    </LocaleProvider>
  )
}
