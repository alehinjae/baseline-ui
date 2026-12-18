import type { ComponentProps } from 'react'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { expectNoA11yViolations } from '../../test/a11y'
import { ButtonLink } from './ButtonLink'

describe('ButtonLink', () => {
  it('é um link de verdade, sem atributos de botão', () => {
    render(<ButtonLink href="/planos">Ver planos</ButtonLink>)
    const link = screen.getByRole('link', { name: 'Ver planos' })
    expect(link).toHaveAttribute('href', '/planos')
    expect(link).not.toHaveAttribute('role')
    expect(link).not.toHaveAttribute('type')
    expect(link).not.toHaveAttribute('tabindex')
  })

  it('usa as variantes e os tamanhos do Button, com solid/md como padrão', () => {
    render(
      <>
        <ButtonLink href="/a">Padrão</ButtonLink>
        <ButtonLink href="/b" variant="outline" size="lg" className="extra">
          Outro
        </ButtonLink>
      </>,
    )
    const padrao = screen.getByRole('link', { name: 'Padrão' })
    expect(padrao).toHaveAttribute('data-bl-variant', 'solid')
    expect(padrao).toHaveAttribute('data-bl-size', 'md')
    const outro = screen.getByRole('link', { name: 'Outro' })
    expect(outro).toHaveAttribute('data-bl-variant', 'outline')
    expect(outro).toHaveAttribute('data-bl-size', 'lg')
    expect(outro).toHaveClass('bl-button', 'bl-button-link', 'extra')
  })

  it('render troca o <a> pelo link do roteador e mantém classe e atributos', () => {
    function RouterLink({ to, children, ...props }: ComponentProps<'a'> & { to: string }) {
      return (
        <a data-router="" href={to} {...props}>
          {children}
        </a>
      )
    }
    render(
      <ButtonLink render={<RouterLink to="/planos" className="rota" />} variant="ghost">
        Ver planos
      </ButtonLink>,
    )
    const link = screen.getByRole('link', { name: 'Ver planos' })
    expect(link).toHaveAttribute('data-router')
    expect(link).toHaveAttribute('href', '/planos')
    expect(link).toHaveAttribute('data-bl-variant', 'ghost')
    expect(link).toHaveClass('bl-button', 'rota')
  })

  it('não tem violações de acessibilidade', async () => {
    const { container } = render(<ButtonLink href="/planos">Ver planos</ButtonLink>)
    await expectNoA11yViolations(container)
  })
})
