import { mergeProps } from '@base-ui/react/merge-props'
import type { SyntheticEvent } from 'react'

// Quanto maior a peça, mais longe o ponto de vista: a altura encolhe até 2px, e a
// largura, até 6px, num botão pequeno e num da largura da tela.
// A medida é feita na hora de apertar, sem custo para a peça parada (ADR 0037).
function measure({ currentTarget: el }: SyntheticEvent<HTMLElement>) {
  const distance = Math.max(el.offsetHeight, el.offsetWidth / 3, 24)
  el.style.setProperty('--press-distance', `${distance}px`)
}

const handlers = { onPointerDown: measure, onKeyDown: measure }

/** Junta a medida às props do produto, sem tirar os eventos que ele já ouve. */
export const withPress = <P extends object>(props: P) =>
  mergeProps<'button'>(handlers, props) as unknown as P
