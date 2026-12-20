import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { expectNoA11yViolations } from '../../test/a11y'
import { ScrollArea } from './ScrollArea'

describe('ScrollArea', () => {
  it('rótulo, papel e foco vão para o elemento que rola', () => {
    let rola: HTMLDivElement | null = null
    render(
      <ScrollArea
        aria-label="Histórico"
        role="region"
        viewportRef={(el) => {
          rola = el
        }}
      >
        <p>Primeira linha</p>
      </ScrollArea>,
    )
    const regiao = screen.getByRole('region', { name: 'Histórico' })
    expect(regiao).toHaveClass('bl-scroll-area-viewport')
    expect(regiao).toHaveAttribute('tabindex', '0')
    expect(rola).toBe(regiao)
    expect(screen.getByText('Primeira linha')).toBeInTheDocument()
  })

  it('className e style vão para a caixa de fora, onde fica a altura', () => {
    const { container } = render(
      <ScrollArea aria-label="Lista" className="minha" style={{ maxHeight: 200 }}>
        <p>Item</p>
      </ScrollArea>,
    )
    const caixa = container.firstElementChild as HTMLElement
    expect(caixa).toHaveClass('bl-scroll-area', 'minha')
    expect(caixa.style.maxHeight).toBe('200px')
  })

  it('a barra fica montada, escondida até ser preciso', () => {
    const { container } = render(
      <ScrollArea aria-label="Lista">
        <p>Item</p>
      </ScrollArea>,
    )
    expect(container.querySelector('.bl-scroll-area-scrollbar')).toBeInTheDocument()
    expect(container.querySelector('.bl-scroll-area-thumb')).toBeInTheDocument()
    expect(container.firstElementChild).not.toHaveAttribute('data-bl-notice')
  })

  it('não tem violações de acessibilidade', async () => {
    const { container } = render(
      <ScrollArea aria-label="Mensagens" role="region">
        <p>Olá</p>
      </ScrollArea>,
    )
    await expectNoA11yViolations(container)
  })
})
