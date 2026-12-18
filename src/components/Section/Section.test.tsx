import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { expectNoA11yViolations } from '../../test/a11y'
import { Section } from './Section'

describe('Section', () => {
  it('é uma região com o nome do título', async () => {
    const { container } = render(
      <Section title="Equipe" titleAs="h3" description="Quem edita" actions={<button>Mais</button>}>
        Ana
      </Section>,
    )
    expect(screen.getByRole('region', { name: 'Equipe' })).toHaveTextContent('Ana')
    expect(screen.getByRole('heading', { level: 3 })).toBeInTheDocument()
    await expectNoA11yViolations(container)
  })
})
