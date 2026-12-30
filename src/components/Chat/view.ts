// O que está na tela, a partir das mensagens que o produto passa. Uma mensagem que
// sai da lista ainda fica um instante, para sair com movimento, e a resposta ocupa
// o balão de quem estava digitando.

export interface ChatMessage {
  /** o mesmo do começo ao fim: trocar o `id` faz a mensagem sair e entrar de novo */
  id: string | number
  from: 'me' | 'them'
  text: string
}

export interface Item {
  key: string
  id?: ChatMessage['id']
  from: ChatMessage['from']
  text: string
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
    const old = known.get(id)
    if (old) {
      // o mesmo objeto, para o grupo que não mudou não ser medido de novo
      const same = old.from === from && old.text === text && !old.leaving
      return same ? old : { ...old, from, text, leaving: undefined }
    }
    if (i === reply) return { ...typist!, id, text, typing: undefined }
    const origin =
      live && i > lastKnown
        ? from === 'me' && hasField && i === messages.length - 1
          ? 'field'
          : 'sprout'
        : undefined
    return { key: newKey(), id, from, text, origin }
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

/** Mensagens seguidas da mesma pessoa. */
export function groupItems(items: Item[]) {
  const groups: Item[][] = []
  for (const item of items) {
    const last = groups.at(-1)
    if (last?.[0].from === item.from) last.push(item)
    else groups.push([item])
  }
  return groups
}
