import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { expectNoA11yViolations } from '../../test/a11y'
import { Carousel, type CarouselProps } from './Carousel'

// jsdom não mede nada: aqui ficam a ordem, os nomes e o teclado. A rolagem de
// verdade é conferida em site/tests/carrossel.e2e.ts.
const Example = (props: Partial<CarouselProps>) => (
  <Carousel aria-label="Passeio" {...props}>
    <button>Um</button>
    <button>Dois</button>
    <button>Três</button>
  </Carousel>
)
const previous = () => screen.getByRole('button', { name: 'Anterior' })
const next = () => screen.getByRole('button', { name: 'Próximo' })

describe('Carousel', () => {
  it('anda pelos botões e anuncia a posição', async () => {
    const onIndexChange = vi.fn()
    const { container } = render(<Example onIndexChange={onIndexChange} />)
    expect(screen.getByRole('group', { name: 'Passeio' })).toBeInTheDocument()
    await userEvent.click(next())
    expect(screen.getByRole('status')).toHaveTextContent('2 de 3')
    expect(onIndexChange).toHaveBeenLastCalledWith(1)
    await expectNoA11yViolations(container)
  })

  it('no fim, o botão para, mas o foco continua nele', async () => {
    render(<Example defaultIndex={1} />)
    await userEvent.click(next())
    expect(next()).toHaveAttribute('aria-disabled', 'true')
    expect(next()).toHaveFocus()
    await userEvent.click(next())
    expect(screen.getByRole('status')).toHaveTextContent('3 de 3')
    await userEvent.keyboard('{ArrowLeft}')
    expect(screen.getByRole('status')).toHaveTextContent('2 de 3')
  })

  it('as setas do teclado andam, e o que está fora da vista fica inerte', async () => {
    render(<Example />)
    await userEvent.click(screen.getByRole('button', { name: 'Um' }))
    await userEvent.keyboard('{ArrowRight}')
    expect(screen.getByText('Um').parentElement).toHaveAttribute('inert')
    expect(screen.getByText('Dois').parentElement).not.toHaveAttribute('inert')
    await userEvent.keyboard('{ArrowLeft}{ArrowLeft}')
    expect(previous()).toHaveAttribute('aria-disabled', 'true')
  })

  it('não rouba as setas de um campo de texto', async () => {
    render(
      <Carousel aria-label="Passeio">
        <input aria-label="Nome" />
        <p>Dois</p>
      </Carousel>,
    )
    await userEvent.type(screen.getByRole('textbox'), 'oi{ArrowRight}')
    expect(screen.getByRole('status')).toHaveTextContent('1 de 2')
  })

  it('obedece a quem controla a posição', async () => {
    const { rerender } = render(<Example index={0} />)
    await userEvent.click(next())
    expect(screen.getByRole('status')).toHaveTextContent('1 de 3')
    rerender(<Example index={2} />)
    expect(screen.getByRole('status')).toHaveTextContent('3 de 3')
  })

  it('lazy: monta só o atual; os vizinhos, quando alguém chega perto', () => {
    render(<Example lazy />)
    expect(screen.queryByText('Dois')).not.toBeInTheDocument()
    fireEvent.pointerEnter(screen.getByRole('group', { name: 'Passeio' }))
    expect(screen.getByText('Dois')).toBeInTheDocument()
    expect(screen.queryByText('Três')).not.toBeInTheDocument()
  })

  it('lazy na faixa: monta também o vizinho, que aparece pela metade', () => {
    render(<Example lazy layout="strip" />)
    expect(screen.getByText('Dois')).toBeInTheDocument()
    expect(screen.queryByText('Três')).not.toBeInTheDocument()
  })

  it('um item só: sem botões e sem contagem', () => {
    render(
      <Carousel aria-label="Passeio">
        <p>Um</p>
      </Carousel>,
    )
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('a área que rola só recebe foco quando nada dentro recebe', () => {
    const { container, rerender } = render(<Example />)
    const area = () => container.querySelector('.bl-carousel-viewport')
    expect(area()).not.toHaveAttribute('tabindex')
    rerender(
      <Carousel aria-label="Passeio">
        <p>Um</p>
        <p>Dois</p>
      </Carousel>,
    )
    expect(area()).toHaveAttribute('tabindex', '0')
  })

  it('o formato vira atributo', () => {
    render(<Example layout="strip" />)
    expect(screen.getByRole('group', { name: 'Passeio' })).toHaveAttribute(
      'data-bl-layout',
      'strip',
    )
  })
})
