import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { expectNoA11yViolations } from '../../test/a11y'
import { PanelLayout } from './PanelLayout'

describe('PanelLayout', () => {
  it.each([
    ['start', 'PainelConteúdo'],
    ['end', 'ConteúdoPainel'],
  ] as const)('side=%s: a ordem de leitura é a da tela', async (side, order) => {
    const { container } = render(
      <PanelLayout panelLabel="Filtros" panel="Painel" side={side}>
        Conteúdo
      </PanelLayout>,
    )
    expect(container).toHaveTextContent(order)
    expect(screen.getByRole('complementary', { name: 'Filtros' })).toHaveTextContent('Painel')
    await expectNoA11yViolations(container)
  })
})
