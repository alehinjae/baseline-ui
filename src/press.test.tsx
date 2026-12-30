import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Button } from './components/Button/Button'
import { ButtonLink } from './components/ButtonLink/ButtonLink'
import * as Tabs from './components/Tabs/Tabs'

// o jsdom não mede nada: a peça tem 300 por 40
const sized = (width: number, height: number) => {
  vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(width)
  vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(height)
}
const distance = (el: HTMLElement) => el.style.getPropertyValue('--press-distance')

describe('clique', () => {
  afterEach(() => vi.restoreAllMocks())

  it.each([
    ['larga: um terço da largura', 300, 40, '100px'],
    ['alta: a altura', 60, 44, '44px'],
    ['pequena: no mínimo 24px', 20, 20, '24px'],
  ])('%s', (_, width, height, expected) => {
    sized(width, height)
    render(<Button>Salvar</Button>)
    const button = screen.getByRole('button')
    expect(distance(button)).toBe('')
    fireEvent.pointerDown(button)
    expect(distance(button)).toBe(expected)
  })

  it('vale para o teclado, a aba e o link com cara de botão', () => {
    sized(300, 40)
    render(
      <>
        <ButtonLink href="/">Planos</ButtonLink>
        <Tabs.Root defaultValue="a">
          <Tabs.List>
            <Tabs.Tab value="a">Aba</Tabs.Tab>
          </Tabs.List>
        </Tabs.Root>
      </>,
    )
    for (const el of [screen.getByRole('link'), screen.getByRole('tab')]) {
      fireEvent.keyDown(el, { key: ' ' })
      expect(distance(el)).toBe('100px')
    }
  })

  it('não tira o evento nem o estilo do produto', () => {
    sized(300, 40)
    const onPointerDown = vi.fn()
    render(
      <Button onPointerDown={onPointerDown} style={{ width: '100%' }}>
        Salvar
      </Button>,
    )
    const button = screen.getByRole('button')
    fireEvent.pointerDown(button)
    expect(onPointerDown).toHaveBeenCalledOnce()
    expect(button).toHaveStyle({ width: '100%' })
    expect(distance(button)).toBe('100px')
  })
})
