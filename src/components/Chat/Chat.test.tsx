import { StrictMode } from 'react'
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { renderToString } from 'react-dom/server'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { expectNoA11yViolations } from '../../test/a11y'
import { LocaleProvider } from '../LocaleProvider/LocaleProvider'
import { Chat, type ChatMessage } from './Chat'

const messages: ChatMessage[] = [
  { id: 1, from: 'them', text: 'Oi!' },
  { id: 2, from: 'me', text: 'Tudo bem?' },
  { id: 3, from: 'me', text: 'Você vem hoje?' },
]

afterEach(() => vi.unstubAllGlobals())

describe('Chat', () => {
  it('é uma região de conversa, com as seguidas da mesma pessoa num grupo só', () => {
    render(<Chat contactName="Ana" messages={messages} />)
    const log = screen.getByRole('log', { name: 'Conversa com Ana' })
    expect(within(log).getByRole('group', { name: 'Ana' })).toHaveTextContent('Oi!')
    const mine = within(log).getByRole('group', { name: 'Você' })
    expect(mine.querySelectorAll('p')).toHaveLength(2)
  })

  it('Enter e o botão enviam o texto sem espaços sobrando e limpam o campo', async () => {
    const onSend = vi.fn()
    render(<Chat contactName="Ana" messages={messages} onSend={onSend} />)
    const field = screen.getByRole('textbox', { name: 'Mensagem' })
    await userEvent.type(field, '  Até já  {Enter}')
    expect(onSend).toHaveBeenLastCalledWith('Até já')
    expect(field).toHaveValue('')
    expect(field).toHaveFocus()
    await userEvent.type(field, 'Certo')
    await userEvent.click(screen.getByRole('button', { name: 'Enviar' }))
    expect(onSend).toHaveBeenLastCalledWith('Certo')
    expect(onSend).toHaveBeenCalledTimes(2)
  })

  it('texto vazio não é enviado', async () => {
    const onSend = vi.fn()
    render(<Chat contactName="Ana" messages={messages} onSend={onSend} />)
    await userEvent.type(screen.getByRole('textbox'), '   {Enter}')
    expect(onSend).not.toHaveBeenCalled()
  })

  it('sem onSend, a conversa é só para ler', () => {
    render(<Chat contactName="Ana" messages={messages} />)
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('avisa quem está digitando e para de avisar quando a resposta chega', () => {
    const { rerender } = render(<Chat contactName="Ana" messages={messages} typing />)
    expect(screen.getByRole('status')).toHaveTextContent('Ana está digitando')
    const reply: ChatMessage[] = [...messages, { id: 4, from: 'them', text: 'Vou sim!' }]
    rerender(<Chat contactName="Ana" messages={reply} />)
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
    expect(screen.getByText('Vou sim!')).toBeInTheDocument()
  })

  it.each([true, false])('a mensagem apagada sai (menos movimento: %s)', async (matches) => {
    vi.stubGlobal('matchMedia', () => ({ matches }))
    const { rerender } = render(
      <StrictMode>
        <Chat contactName="Ana" messages={messages} />
      </StrictMode>,
    )
    rerender(
      <StrictMode>
        <Chat contactName="Ana" messages={messages.slice(0, 2)} />
      </StrictMode>,
    )
    await waitFor(() => expect(screen.queryByText('Você vem hoje?')).not.toBeInTheDocument(), {
      timeout: 4000,
    })
    expect(screen.getByText('Tudo bem?')).toBeInTheDocument()
  })

  describe('rolagem', () => {
    // o jsdom não mede nada: cada mensagem vale 100px, e a janela, 200px
    const sizes = {
      offsetHeight: (el: Element) => el.querySelectorAll('p').length * 100,
      scrollHeight: (el: Element) => el.querySelectorAll('p').length * 100,
      clientHeight: () => 200,
    }
    const before = Object.entries(sizes).map(([key, size]) => {
      const owner = key === 'offsetHeight' ? HTMLElement.prototype : Element.prototype
      return { key, size, owner, old: Object.getOwnPropertyDescriptor(owner, key)! }
    })
    beforeEach(() => {
      vi.stubGlobal('matchMedia', () => ({ matches: true }))
      for (const { key, size, owner } of before)
        Object.defineProperty(owner, key, {
          configurable: true,
          get(this: Element) {
            return size(this)
          },
        })
    })
    afterEach(() => before.forEach(({ key, owner, old }) => Object.defineProperty(owner, key, old)))

    const many: ChatMessage[] = Array.from({ length: 10 }, (_, i) => ({
      id: i + 10,
      from: i % 2 ? 'me' : 'them',
      text: `Mensagem ${i}`,
    }))
    const setup = () => {
      const view = render(<Chat contactName="Ana" messages={many} />)
      const log = screen.getByRole('log')
      return {
        log,
        show: (messages: ChatMessage[], typing = false) =>
          view.rerender(<Chat contactName="Ana" messages={messages} typing={typing} />),
        readOld: () => {
          log.scrollTop = 300
          fireEvent.scroll(log)
        },
      }
    }

    it('abre no fim, e acompanha quem está no fim', () => {
      const { log, show } = setup()
      expect(log.scrollTop).toBe(1000)
      show([...many, { id: 99, from: 'them', text: 'Nova' }])
      expect(log.scrollTop).toBe(1100)
    })

    it('quem lê mensagens antigas fica onde está, e quem envia volta para o fim', () => {
      const { log, show, readOld } = setup()
      readOld()
      const reply: ChatMessage[] = [...many, { id: 98, from: 'them', text: 'Nova' }]
      show(reply)
      expect(log.scrollTop).toBe(300)
      // o “digitando” pode chegar na mesma atualização
      show([...reply, { id: 99, from: 'me', text: 'Minha' }], true)
      expect(log.scrollTop).toBe(1200)
    })

    it('histórico carregado em cima não move o que está à vista', () => {
      const { log, show, readOld } = setup()
      readOld()
      show([{ id: 1, from: 'me', text: 'A' }, { id: 2, from: 'them', text: 'B' }, ...many])
      expect(log.scrollTop).toBe(500)
    })

    it('outra conversa abre no fim', () => {
      const { log, show, readOld } = setup()
      readOld()
      show(many.map((m) => ({ ...m, id: `outra-${m.id}` })))
      expect(log.scrollTop).toBe(1000)
    })

    it('apagar embaixo, com a pessoa lendo em cima, não move nada', async () => {
      const { log, show, readOld } = setup()
      readOld()
      show(many.filter((m) => m.id !== 18))
      await waitFor(() => expect(screen.queryByText('Mensagem 8')).not.toBeInTheDocument())
      expect(log.scrollTop).toBe(300)
    })
  })

  it('no servidor, as mensagens já vêm no HTML, cada uma com o próprio fundo', () => {
    const html = renderToString(<Chat contactName="Ana" messages={messages} onSend={() => {}} />)
    expect(html).toContain('Você vem hoje?')
    expect(html).not.toContain('data-bl-drawn')
  })

  it('segue o idioma do LocaleProvider, e a prop vence', () => {
    render(
      <LocaleProvider locale="en">
        <Chat contactName="Ana" messages={messages} typing onSend={() => {}} inputLabel="Reply" />
      </LocaleProvider>,
    )
    expect(screen.getByRole('log', { name: 'Conversation with Ana' })).toBeInTheDocument()
    expect(screen.getByRole('group', { name: 'You' })).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('Ana is typing')
    expect(screen.getByRole('button', { name: 'Send' })).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: 'Reply' })).toBeInTheDocument()
  })

  describe('hora, dia e links', () => {
    const at = (day: number, hour: number) => new Date(2026, 0, day, hour, 5)
    const dated: ChatMessage[] = [
      { id: 1, from: 'me', text: 'Antiga', sentAt: at(2, 9) },
      { id: 2, from: 'me', text: 'De ontem', sentAt: at(4, 23) },
      { id: 3, from: 'me', text: 'De hoje', sentAt: at(5, 0).toISOString() },
      { id: 4, from: 'me', text: 'Também', sentAt: at(5, 14).getTime() },
    ]
    beforeEach(() => vi.spyOn(Date, 'now').mockReturnValue(at(5, 15).getTime()))
    afterEach(() => vi.restoreAllMocks())

    it('mostra a hora de quem lê em cada mensagem, e o dia só quando muda', () => {
      const { container } = render(<Chat contactName="Ana" messages={dated} />)
      const days = [...container.querySelectorAll('.bl-chat-day')].map((d) => d.textContent)
      expect(days).toEqual(['2 de janeiro de 2026', 'Ontem', 'Hoje'])
      expect(screen.getByText('14:05')).toHaveAttribute('datetime', at(5, 14).toISOString())
      expect(screen.getAllByRole('group')).toHaveLength(3)
    })

    it('segue o idioma', () => {
      const { container } = render(
        <LocaleProvider locale="en">
          <Chat contactName="Ana" messages={dated} />
        </LocaleProvider>,
      )
      expect(container.querySelector('.bl-chat-day')).toHaveTextContent('January 2, 2026')
      expect(screen.getByText(/^2:05\sPM$/)).toBeInTheDocument()
      expect(screen.getByText('Today')).toBeInTheDocument()
    })

    it('sem data, ou com data inválida, não mostra nada', () => {
      const { container } = render(
        <Chat contactName="Ana" messages={[messages[0], { ...messages[1], sentAt: 'x' }]} />,
      )
      expect(container.querySelector('time, .bl-chat-day')).toBeNull()
    })

    it('o endereço vira link, em outra aba e sem dizer de onde veio', () => {
      render(
        <Chat
          contactName="Ana"
          messages={[{ id: 1, from: 'them', text: 'Veja https://exemplo.com/a.' }]}
        />,
      )
      const link = screen.getByRole('link', { name: 'https://exemplo.com/a' })
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noopener noreferrer')
      expect(link.closest('p')).toHaveTextContent('Veja https://exemplo.com/a.')
    })

    it('o HTML do servidor não depende do fuso dele', () => {
      const html = renderToString(
        <Chat
          contactName="Ana"
          messages={[{ id: 1, from: 'me', text: 'a', sentAt: '2026-01-02T23:30:00Z' }]}
        />,
      )
      expect(html).toContain('23:30')
      expect(html).toContain('2 de janeiro de 2026')
    })

    it('não tem violações de acessibilidade', async () => {
      const { container } = render(
        <Chat
          contactName="Ana"
          messages={[...dated, { ...dated[3], id: 5, text: 'https://exemplo.com' }]}
          onSend={() => {}}
        />,
      )
      await expectNoA11yViolations(container)
    })
  })

  it('não tem violações de acessibilidade', async () => {
    const { container } = render(
      <Chat header={<h2>Ana</h2>} contactName="Ana" messages={messages} typing onSend={() => {}} />,
    )
    await expectNoA11yViolations(container)
  })
})
