import {
  Fragment,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
  type SyntheticEvent,
} from 'react'
import { Icon } from '../../icons'
import { Button } from '../Button/Button'
import { useBuiltInTexts } from '../LocaleProvider/LocaleProvider'
import { ScrollArea } from '../ScrollArea/ScrollArea'
import { Group } from './Group'
import { animate, atRest, prefersReducedMotion, settle, spring, step } from './spring'
import { dayOf, groupItems, nextView, type ChatMessage } from './view'

export type { ChatMessage }

/** Até esta distância do fim, em px, quem lê ainda está acompanhando a conversa. */
const NEAR_END = 48
const DAY = 24 * 60 * 60 * 1000

const useBeforePaint = typeof window === 'undefined' ? useEffect : useLayoutEffect

export interface ChatProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** da mais antiga para a mais nova; quem guarda é o produto */
  messages: ChatMessage[]
  /** o nome da outra pessoa, para o leitor de tela */
  contactName: string
  /** a outra pessoa está digitando */
  typing?: boolean
  /** recebe o texto do campo. Sem ela, a conversa é só para ler, e o campo não aparece */
  onSend?: (text: string) => void
  /** fica preso no alto: nome, situação, voltar */
  header?: ReactNode
  inputLabel?: string
  sendLabel?: string
}

/**
 * Conversa entre duas pessoas. Mensagens seguidas da mesma pessoa viram uma massa
 * só; a enviada sai do campo como uma gota e se junta às outras (ADR 0036).
 */
export function Chat({
  messages,
  contactName,
  typing = false,
  onSend,
  header,
  inputLabel,
  sendLabel,
  className = '',
  ...props
}: ChatProps) {
  const texts = useBuiltInTexts().chat
  const hasField = !!onSend
  const [seen, setSeen] = useState(() => ({
    messages,
    typing,
    view: nextView({ items: [], count: 0 }, messages, typing, false),
  }))
  if (seen.messages !== messages || seen.typing !== typing)
    setSeen({ messages, typing, view: nextView(seen.view, messages, typing, hasField) })
  const { items } = seen.view
  // O servidor não sabe o fuso de quem lê. A primeira passada usa UTC nos dois lados, para
  // o HTML bater, e a hora daqui entra antes de aparecer na tela.
  const [utc, setUtc] = useState(true)
  useBeforePaint(() => setUtc(false), [])
  const groups = useMemo(() => groupItems(items, utc), [items, utc])

  const box = useRef<HTMLDivElement>(null)
  const content = useRef<HTMLDivElement>(null)
  const field = useRef<HTMLDivElement>(null)
  // o que já estava na primeira tela não entra com movimento
  const played = useRef<Set<string>>(null as unknown as Set<string>)
  played.current ??= new Set(items.map((i) => i.key))
  const height = useRef(0)
  const [head, tail] = [items.at(0), items.at(-1)]
  const last = tail?.typing ? items.at(-2) : tail
  const ends = useRef({ head, tail, last })
  const seenEnds = useRef(ends.current)
  // por referência: um grupo que não mudou continua com a mesma função
  ends.current = { head, tail, last }
  const atEnd = useRef(true)
  const rise = useRef(spring(0, 0, 210, 27))
  const stopRise = useRef<(() => void) | null>(null)

  // Chegou mensagem: as de cima não saltam, sobem abrindo espaço. Cada grupo chama
  // isto antes de medir, porque o efeito dele roda antes do daqui; a partir da
  // segunda chamada não há mais diferença, e nada acontece.
  const makeRoom = useCallback(() => {
    const scroller = box.current
    const inner = content.current
    if (!scroller || !inner) return
    const grew = height.current ? inner.offsetHeight - height.current : 0
    height.current = inner.offsetHeight
    const { tail, last } = ends.current
    const isNew = (end: 'head' | 'tail' | 'last') =>
      ends.current[end]?.key !== seenEnds.current[end]?.key
    const newHead = isNew('head')
    const newTail = isNew('tail')
    const other = !!seenEnds.current.head && newHead && isNew('last')
    const sent = last?.from === 'me' && !played.current.has(last.key)
    seenEnds.current = ends.current
    // quem envia, ou abre outra conversa, vai para o fim; quem lê as antigas fica onde está
    if (sent || other) atEnd.current = true
    if (!atEnd.current) {
      // chegou histórico em cima: o que estava à vista não se mexe
      if (newHead) scroller.scrollTop += grew
      return
    }
    scroller.scrollTop = scroller.scrollHeight
    const live = newTail || tail?.leaving || grew < 0
    if (!grew || !live || other || prefersReducedMotion()) return
    const s = rise.current
    s.x += grew
    inner.style.transform = `translateY(${s.x}px)`
    stopRise.current?.()
    stopRise.current = animate((dt) => {
      step(s, dt)
      const done = atRest(s)
      if (done) settle(s)
      inner.style.transform = done ? '' : `translateY(${s.x}px)`
      return !done
    })
  }, [])
  useBeforePaint(makeRoom, [makeRoom, items])
  useEffect(() => () => stopRise.current?.(), [])

  const drop = useCallback((key: string) => {
    setSeen((now) => ({
      ...now,
      view: { ...now.view, items: now.view.items.filter((i) => i.key !== key) },
    }))
  }, [])

  // o canto do balão é desenhado com o número da marca em uso
  const [look, setLook] = useState(0)
  useEffect(() => {
    const observer = new MutationObserver(() => setLook((n) => n + 1))
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-bl-brand', 'data-bl-theme', 'class', 'style'],
    })
    return () => observer.disconnect()
  }, [])

  // a altura da caixa mudou (o teclado do celular abriu): continua no fim
  useEffect(() => {
    const scroller = box.current
    if (!scroller || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(() => {
      if (atEnd.current) scroller.scrollTop = scroller.scrollHeight
    })
    observer.observe(scroller)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      {...props}
      className={`bl-chat ${className}`.trim()}
      data-bl-readonly={hasField ? undefined : ''}
    >
      {header && <div className="bl-chat-header">{header}</div>}
      <ScrollArea
        className="bl-chat-area"
        role="log"
        aria-label={texts.label(contactName)}
        viewportRef={box}
        onScroll={(e) => {
          const el = e.currentTarget
          atEnd.current = el.scrollHeight - el.scrollTop - el.clientHeight < NEAR_END
        }}
      >
        <div className="bl-chat-content" ref={content}>
          {groups.map(({ items, day }) => (
            <Fragment key={items[0].key}>
              {day !== undefined && (
                <p className="bl-chat-day" suppressHydrationWarning>
                  {texts.day(new Date(day), (dayOf(Date.now(), utc) - day) / DAY)}
                </p>
              )}
              <Group
                name={items[0].from === 'me' ? texts.me : contactName}
                items={items}
                look={look}
                utc={utc}
                field={field}
                played={played}
                onGone={drop}
                beforeMeasure={makeRoom}
              />
            </Fragment>
          ))}
        </div>
      </ScrollArea>
      <span className="bl-chat-status" role="status">
        {typing ? texts.typing(contactName) : ''}
      </span>
      {onSend && (
        <Composer
          field={field}
          onSend={onSend}
          inputLabel={inputLabel ?? texts.input}
          sendLabel={sendLabel ?? texts.send}
        />
      )}
    </div>
  )
}

interface ComposerProps {
  field: React.RefObject<HTMLDivElement | null>
  onSend: (text: string) => void
  inputLabel: string
  sendLabel: string
}

function Composer({ field, onSend, inputLabel, sendLabel }: ComposerProps) {
  const [draft, setDraft] = useState('')

  function send(event: SyntheticEvent) {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return
    onSend(text)
    setDraft('')
  }

  return (
    <form className="bl-chat-composer" onSubmit={send}>
      <div className="bl-chat-field" ref={field}>
        <input
          className="bl-chat-input"
          aria-label={inputLabel}
          placeholder={inputLabel}
          autoComplete="off"
          enterKeyHint="send"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
        />
        <Button type="submit" className="bl-chat-send" aria-label={sendLabel}>
          <Icon name="arrowUp" />
        </Button>
      </div>
    </form>
  )
}
