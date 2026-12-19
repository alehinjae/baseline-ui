import * as baseline from 'baseline-ui'
import type { ComponentType } from 'react'

type Pecas = Record<string, ComponentType<Record<string, unknown>>>

// Props que só fazem sentido com vários itens dentro: o exemplo já mostra.
const SEM_AMOSTRA = [
  'direction',
  'gap',
  'align',
  'justify',
  'cols',
  'interactive',
  'attached',
  'steppers',
  'titleAs',
  'side',
  'splitAt',
  'narrow',
  'layout',
]

// nos compostos, só o Progress cabe numa amostra de uma linha
export const temAmostra = (prop: string, nome: string, composto: boolean) =>
  !SEM_AMOSTRA.includes(prop) && (!composto || nome === 'Progress')

interface Props {
  nome: string
  composto: boolean
  prop: string
  valor: string | number | boolean
}

/** Mostra um valor de uma prop. Só HTML: é renderizado no build, sem JavaScript. */
export default function Variante({ nome, composto, prop, valor }: Props) {
  const peca = (baseline as unknown as Record<string, unknown>)[nome]

  if (composto) {
    const { Root, Track, Indicator } = peca as Pecas
    return (
      <Root {...{ [prop]: valor }} value={60} aria-label={String(valor)}>
        <Track>
          <Indicator />
        </Track>
      </Root>
    )
  }

  const Peca = peca as ComponentType<Record<string, unknown>>
  // não tem texto dentro
  if (nome === 'Skeleton') return <Peca {...{ [prop]: valor }} />
  if (nome === 'Spinner') return <Peca {...{ [prop]: valor }} label={`Tamanho ${valor}`} />
  // `as`: amostra de título não pode virar título de verdade na página
  const extra = nome === 'Text' ? { as: 'span' } : {}
  return (
    <Peca {...{ [prop]: valor }} {...extra}>
      {String(valor)}
    </Peca>
  )
}
