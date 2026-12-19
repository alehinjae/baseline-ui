import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Skeleton } from './Skeleton'

describe('Skeleton', () => {
  it('some para leitores de tela e soma a classe de quem usa', () => {
    const { container } = render(<Skeleton variant="block" className="foto" />)
    const skeleton = container.firstElementChild
    expect(skeleton).toHaveAttribute('aria-hidden', 'true')
    expect(skeleton).toHaveAttribute('data-bl-variant', 'block')
    expect(skeleton).toHaveClass('bl-skeleton', 'foto')
  })
})
