import { LocaleProvider } from 'baseline-ui'
import type { ComponentType } from 'react'
import type { Idioma } from '../textos/tipos'

// Um componente só, com todos os exemplos: o Astro não aceita `client:*` num
// componente escolhido em tempo de execução.
const exemplos = {
  pt: import.meta.glob<{ default: ComponentType }>('../../../examples/**/*.tsx', { eager: true }),
  // os mesmos arquivos, com os textos trocados pelo dicionário (astro.config.mjs)
  en: import.meta.glob<{ default: ComponentType }>('../../../examples/**/*.tsx', {
    eager: true,
    query: '?en',
  }),
}

export default function Exemplo({ arquivo, idioma = 'pt' }: { arquivo: string; idioma?: Idioma }) {
  const lista = exemplos[idioma]
  const modulo = lista[`../../../${arquivo}`] ?? lista[`../../../${arquivo}?en`]
  if (!modulo) throw new Error(`exemplo do manifest não encontrado: ${arquivo}`)
  const Conteudo = modulo.default
  // os textos que os próprios componentes escrevem também mudam de idioma
  return (
    <LocaleProvider locale={idioma === 'en' ? 'en' : 'pt-BR'}>
      <Conteudo />
    </LocaleProvider>
  )
}
