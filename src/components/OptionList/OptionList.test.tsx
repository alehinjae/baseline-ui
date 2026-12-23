import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { expectNoA11yViolations } from '../../test/a11y'
import * as OptionList from './OptionList'

const option = (name: string) => screen.getByRole('button', { name })

describe('OptionList', () => {
  it('é uma lista com nome, e cada opção é um botão', () => {
    render(
      <OptionList.Root aria-label="Visões prontas">
        <OptionList.Item>Hoje</OptionList.Item>
        <OptionList.Item>Atrasadas</OptionList.Item>
      </OptionList.Root>,
    )
    expect(screen.getByRole('list', { name: 'Visões prontas' })).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
    expect(option('Hoje')).toHaveAttribute('type', 'button')
  })

  it('só a escolhida é anunciada como a atual', () => {
    render(
      <OptionList.Root aria-label="Visões prontas">
        <OptionList.Item selected>Hoje</OptionList.Item>
        <OptionList.Item>Atrasadas</OptionList.Item>
      </OptionList.Root>,
    )
    expect(option('Hoje')).toHaveAttribute('aria-current', 'true')
    expect(option('Atrasadas')).not.toHaveAttribute('aria-current')
  })

  it('responde a cada toque, mesmo na que já está escolhida', async () => {
    const onClick = vi.fn()
    render(
      <OptionList.Root aria-label="Visões prontas">
        <OptionList.Item selected onClick={onClick}>
          Hoje
        </OptionList.Item>
      </OptionList.Root>,
    )
    await userEvent.click(option('Hoje'))
    await userEvent.tab()
    option('Hoje').focus()
    await userEvent.keyboard('{Enter}')
    expect(onClick).toHaveBeenCalledTimes(2)
  })

  it('desabilitada, não responde', async () => {
    const onClick = vi.fn()
    render(
      <OptionList.Root aria-label="Visões prontas">
        <OptionList.Item disabled onClick={onClick}>
          Hoje
        </OptionList.Item>
      </OptionList.Root>,
    )
    await userEvent.click(option('Hoje'))
    expect(onClick).not.toHaveBeenCalled()
  })

  it('repassa className e atributos', () => {
    render(
      <OptionList.Root aria-label="Visões prontas" className="minha-lista">
        <OptionList.Item className="minha-opcao" data-id="1">
          Hoje
        </OptionList.Item>
      </OptionList.Root>,
    )
    expect(screen.getByRole('list')).toHaveClass('bl-option-list', 'minha-lista')
    expect(option('Hoje')).toHaveClass('bl-option-list-item', 'minha-opcao')
    expect(option('Hoje')).toHaveAttribute('data-id', '1')
  })

  it('não tem violações', async () => {
    const { container } = render(
      <OptionList.Root aria-label="Visões prontas">
        <OptionList.Item selected>Hoje</OptionList.Item>
        <OptionList.Item disabled>Atrasadas</OptionList.Item>
      </OptionList.Root>,
    )
    await expectNoA11yViolations(container)
  })
})
