import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { expectNoA11yViolations } from '../../test/a11y'
import { PageHeader } from './PageHeader'

describe('PageHeader', () => {
  it('o título é o h1, com descrição e ações ao lado', async () => {
    const { container } = render(
      <PageHeader title="Projetos" description="12 ativos" actions={<button>Novo</button>} />,
    )
    expect(screen.getByRole('heading', { level: 1, name: 'Projetos' })).toBeInTheDocument()
    expect(screen.getByText('12 ativos')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Novo' })).toBeInTheDocument()
    await expectNoA11yViolations(container)
  })
})
