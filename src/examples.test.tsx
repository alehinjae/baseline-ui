/// <reference types="vite/client" />
import type { ComponentType } from 'react'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import manifest from '../baseline.manifest.json'
import { expectNoA11yViolations } from './test/a11y'

// Os exemplos de examples/ são o que pessoas e agentes copiam (ADR 0013).
// Aqui cada um roda de verdade; as regras de teclado e as armadilhas
// descritas em usage são conferidas contra o comportamento real.
const modules = import.meta.glob<{ default: ComponentType }>('../examples/**/*.tsx', {
  eager: true,
})

function load(file: string) {
  const module = modules[`../${file}`]
  if (!module) throw new Error(`exemplo não encontrado: ${file}`)
  return module.default
}

function renderExample(file: string) {
  const Example = load(`examples/${file}.tsx`)
  return render(<Example />)
}

const all = Object.entries(manifest.components).flatMap(([name, c]) =>
  c.usage.examples.map((e) => ({ name, ...e })),
)

describe('exemplos do manifest', () => {
  beforeEach(() => {
    vi.spyOn(console, 'error')
    vi.spyOn(console, 'warn')
  })
  afterEach(() => vi.restoreAllMocks())

  it.each(all)('$file: renderiza sem avisos e sem violações', async ({ name, file }) => {
    const Example = load(file)
    const { container } = render(<Example />)
    await expectNoA11yViolations(container)
    if (name === 'Dialog') {
      await userEvent.click(screen.getByRole('button'))
      await expectNoA11yViolations(await screen.findByRole('dialog'))
    }
    expect(console.error).not.toHaveBeenCalled()
    expect(console.warn).not.toHaveBeenCalled()
  })
})

describe('regras de uso conferidas no comportamento', () => {
  it('Dialog: abre com Enter, prende o foco, Esc fecha e devolve o foco', async () => {
    renderExample('Dialog/confirmar-exclusao')
    const trigger = screen.getByRole('button', { name: 'Excluir projeto' })
    await userEvent.tab()
    await userEvent.keyboard('{Enter}')
    const dialog = await screen.findByRole('dialog', { name: 'Excluir o projeto?' })
    await waitFor(() => expect(dialog).toContainElement(document.activeElement as HTMLElement))
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    await waitFor(() => expect(trigger).toHaveFocus())
  })

  it('Dialog: o formulário fecha ao enviar', async () => {
    renderExample('Dialog/formulario')
    await userEvent.click(screen.getByRole('button', { name: 'Renomear' }))
    const dialog = await screen.findByRole('dialog')
    await userEvent.click(within(dialog).getByRole('button', { name: 'Salvar' }))
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
  })

  it('Tabs: setas movem o foco, só Enter abre, Home e End vão às pontas', async () => {
    renderExample('Tabs/secoes')
    const tab = (name: string) => screen.getByRole('tab', { name })
    await userEvent.tab()
    expect(tab('Perfil')).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await waitFor(() => expect(tab('Cobrança')).toHaveFocus())
    expect(tab('Perfil')).toHaveAttribute('aria-selected', 'true')
    await userEvent.keyboard('{Enter}')
    expect(tab('Cobrança')).toHaveAttribute('aria-selected', 'true')
    await userEvent.keyboard('{End}')
    await waitFor(() => expect(tab('Equipe')).toHaveFocus())
    await userEvent.keyboard('{Home}')
    await waitFor(() => expect(tab('Perfil')).toHaveFocus())
  })

  it('Accordion: Enter e Espaço alternam, e as setas não movem o foco', async () => {
    renderExample('Accordion/perguntas')
    const [first, second] = screen.getAllByRole('button')
    await userEvent.tab()
    await userEvent.keyboard('{Enter}')
    expect(first).toHaveAttribute('aria-expanded', 'true')
    await userEvent.keyboard(' ')
    expect(first).toHaveAttribute('aria-expanded', 'false')
    await userEvent.keyboard('{ArrowDown}')
    expect(first).toHaveFocus()
    await userEvent.tab()
    expect(second).toHaveFocus()
  })

  it('Switch: o Field.Label dá o nome, e Espaço e Enter alternam', async () => {
    renderExample('Switch/preferencia')
    const toggle = screen.getByRole('switch', { name: 'Avisos por e-mail' })
    await userEvent.tab()
    await userEvent.keyboard(' ')
    expect(toggle).not.toBeChecked()
    await userEvent.keyboard('{Enter}')
    expect(toggle).toBeChecked()
  })

  it('Field: o erro do envio aparece e some quando o valor é corrigido', async () => {
    renderExample('Field/formulario')
    const submit = screen.getByRole('button', { name: 'Enviar' })
    await userEvent.click(submit)
    expect(await screen.findByText(/Informe um e-mail válido/)).toBeVisible()
    await userEvent.type(screen.getByRole('textbox', { name: 'E-mail' }), 'ana@exemplo.com')
    await userEvent.click(submit)
    await waitFor(() => expect(screen.queryByText(/Informe um e-mail/)).not.toBeInTheDocument())
  })

  it('Field: validar ao sair mostra o erro de formato', async () => {
    renderExample('Field/validar-ao-sair')
    await userEvent.type(screen.getByRole('textbox', { name: 'Site' }), 'exemplo')
    await userEvent.tab()
    expect(await screen.findByText(/https:\/\//)).toBeVisible()
  })

  it('Button: fica ocupado sem perder o foco', async () => {
    renderExample('Button/enviando')
    await userEvent.click(screen.getByRole('button', { name: 'Enviar' }))
    const busy = screen.getByRole('button', { name: 'Enviando…' })
    expect(busy).toHaveAttribute('aria-disabled', 'true')
    expect(busy).toHaveFocus()
  })
})
