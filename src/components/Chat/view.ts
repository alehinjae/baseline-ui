// O que está na tela, a partir das mensagens que o produto passa. Uma mensagem que
// sai da lista ainda fica um instante, para sair com movimento, e a resposta ocupa
// o balão de quem estava digitando.

export interface ChatMessage {
  /** o mesmo do começo ao fim: trocar o `id` faz a mensagem sair e entrar de novo */
  id: string | number
  from: 'me' | 'them'
  /** endereço com http:// ou https:// vira link */
  text: string
  /** quando foi enviada: mostra a hora no balão e separa os dias */
  sentAt?: Date | string | number
}

export interface Item {
  key: string
  id?: ChatMessage['id']
  from: ChatMessage['from']
  text: string
  /** em milissegundos */
  sentAt?: number
  /** field: gota que sai do campo de texto; sprout: nasce no lugar */
  origin?: 'field' | 'sprout'
  typing?: boolean
  leaving?: boolean
}

export interface View {
  items: Item[]
  /** quantas chaves já foram criadas */
  count: number
}

const toTime = (value: ChatMessage['sentAt']) => {
  const time = value === undefined ? NaN : new Date(value).getTime()
  return Number.isNaN(time) ? undefined : time
}

/** Mais que isto de uma vez é histórico chegando, e não conversa: entra parado. */
const LIVE = 3

export function nextView(
  view: View,
  messages: ChatMessage[],
  typing: boolean,
  hasField: boolean,
): View {
  let { count } = view
  const newKey = () => `b${count++}`
  const known = new Map(view.items.filter((i) => !i.typing).map((i) => [i.id, i]))
  const kept = messages.filter((m) => known.has(m.id)).length
  const lastKnown = messages.reduce((last, m, i) => (known.has(m.id) ? i : last), -1)
  const added = messages.length - 1 - lastKnown
  // outra conversa, ou a primeira carga: nada se move
  const other = known.size > 0 && !kept && messages.length > 0
  const live = !other && added <= LIVE && (known.size > 0 || added === 1)
  const typist = view.items.find((i) => i.typing && !i.leaving)
  const reply =
    live && typist ? messages.findIndex((m, i) => i > lastKnown && m.from === 'them') : -1

  const items = messages.map((m, i): Item => {
    const { id, from, text } = m
    const sentAt = toTime(m.sentAt)
    const old = known.get(id)
    if (old) {
      // o mesmo objeto, para o grupo que não mudou não ser medido de novo
      const same = old.from === from && old.text === text && old.sentAt === sentAt && !old.leaving
      return same ? old : { ...old, from, text, sentAt, leaving: undefined }
    }
    if (i === reply) return { ...typist!, id, text, sentAt, typing: undefined }
    const origin =
      live && i > lastKnown
        ? from === 'me' && hasField && i === messages.length - 1
          ? 'field'
          : 'sprout'
        : undefined
    return { key: newKey(), id, from, text, sentAt, origin }
  })

  const still = new Set(items.map((i) => i.key))
  const gone = view.items.filter((i) => !still.has(i.key) && !(typing && i === typist))
  if (!other && gone.length <= LIVE)
    for (const item of gone) {
      const before = view.items[view.items.indexOf(item) - 1]
      const at = before ? items.findIndex((i) => i.key === before.key) + 1 : 0
      items.splice(at, 0, item.leaving ? item : { ...item, leaving: true })
    }

  if (typing)
    items.push(
      typist && reply < 0 && !other
        ? typist
        : { key: newKey(), from: 'them', text: '', typing: true, origin: 'sprout' },
    )
  return { items, count }
}

export interface ItemGroup {
  items: Item[]
  /** só no primeiro grupo de cada dia */
  day?: number
}

/** O dia do calendário, como a meia-noite dele em UTC: dá para subtrair um do outro. */
export function dayOf(time: number, utc: boolean) {
  const d = new Date(time)
  return utc
    ? Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())
    : Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())
}

/** Mensagens seguidas da mesma pessoa, no mesmo dia. */
export function groupItems(items: Item[], utc = false) {
  const groups: ItemGroup[] = []
  let today: number | undefined
  for (const item of items) {
    const day = item.sentAt === undefined ? today : dayOf(item.sentAt, utc)
    const last = groups.at(-1)
    if (day !== today) groups.push({ items: [item], day })
    else if (last?.items[0].from === item.from) last.items.push(item)
    else groups.push({ items: [item] })
    today = day
  }
  return groups
}
