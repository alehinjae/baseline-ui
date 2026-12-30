import { describe, expect, it } from 'vitest'
import { dayOf, groupItems, nextView, type ChatMessage, type View } from './view'

const empty: View = { items: [], count: 0 }
const me = (id: number, text = `m${id}`): ChatMessage => ({ id, from: 'me', text })
const them = (id: number, text = `m${id}`): ChatMessage => ({ id, from: 'them', text })
// o que já estava na primeira tela não se move, e quem garante isso é o Chat
const start = (messages: ChatMessage[]): View => {
  const { items, count } = nextView(empty, messages, false, false)
  return { items: items.map((i) => ({ ...i, origin: undefined })), count }
}
const short = (view: View) =>
  view.items.map((i) => [i.typing ? '...' : i.id, i.origin ?? '', i.leaving ? 'sai' : ''].join(' '))

describe('nextView', () => {
  it('a primeira carga entra parada; a primeira mensagem de todas se move', () => {
    expect(short(nextView(empty, [them(1), me(2)], false, true))).toEqual(['1  ', '2  '])
    expect(short(nextView(empty, [me(1)], false, true))).toEqual(['1 field '])
  })

  it('a mensagem enviada sai do campo; sem campo, nasce no lugar', () => {
    const before = start([them(1)])
    expect(short(nextView(before, [them(1), me(2)], false, true))).toEqual(['1  ', '2 field '])
    expect(short(nextView(before, [them(1), me(2)], false, false))).toEqual(['1  ', '2 sprout '])
  })

  it('quem não mudou continua o mesmo objeto', () => {
    const before = start([them(1), me(2)])
    const after = nextView(before, [them(1), me(2), me(3)], false, true)
    expect(after.items[0]).toBe(before.items[0])
    expect(after.items[1]).toBe(before.items[1])
  })

  it('a resposta ocupa o balão de quem estava digitando', () => {
    const typing = nextView(start([me(1)]), [me(1)], true, true)
    expect(short(typing)).toEqual(['1  ', '... sprout '])
    const after = nextView(typing, [me(1), them(2)], false, true)
    expect(after.items).toHaveLength(2)
    expect(after.items[1]).toMatchObject({ key: typing.items[1].key, id: 2, typing: undefined })
  })

  it('quem continua digitando depois da resposta ganha outro balão', () => {
    const typing = nextView(start([me(1)]), [me(1)], true, true)
    const after = nextView(typing, [me(1), them(2)], true, true)
    expect(short(after)).toEqual(['1  ', '2 sprout ', '... sprout '])
    expect(new Set(after.items.map((i) => i.key)).size).toBe(3)
  })

  it('quem para de digitar sem responder sai', () => {
    const typing = nextView(start([me(1)]), [me(1)], true, true)
    expect(short(nextView(typing, [me(1)], false, true))).toEqual(['1  ', '... sprout sai'])
  })

  it('a apagada fica no lugar dela até sair', () => {
    const before = start([me(1), me(2), me(3)])
    expect(short(nextView(before, [me(1), me(3)], false, true))).toEqual(['1  ', '2  sai', '3  '])
    expect(short(nextView(before, [me(2), me(3)], false, true))).toEqual(['1  sai', '2  ', '3  '])
  })

  it('apagar a última que restava também tem saída', () => {
    expect(short(nextView(start([me(1)]), [], false, true))).toEqual(['1  sai'])
  })

  it('histórico antigo, muitas de uma vez e outra conversa entram parados', () => {
    const before = start([them(3), me(4)])
    const old = nextView(before, [them(1), me(2), them(3), me(4)], false, true)
    expect(old.items.every((i) => !i.origin)).toBe(true)
    const many = [3, 4, 5, 6, 7, 8].map((id) => them(id))
    expect(nextView(before, many, false, true).items.every((i) => !i.origin)).toBe(true)
    expect(short(nextView(before, [them(9), me(10)], false, true))).toEqual(['9  ', '10  '])
  })

  it('texto corrigido não vira outra mensagem', () => {
    const before = start([me(1, 'oi')])
    const after = nextView(before, [me(1, 'olá')], false, true)
    expect(after.items[0]).toMatchObject({ key: before.items[0].key, text: 'olá' })
  })
})

it('groupItems junta as seguidas da mesma pessoa', () => {
  const { items } = start([me(1), me(2), them(3), me(4)])
  expect(groupItems(items).map((g) => g.items.length)).toEqual([2, 1, 1])
})

it('groupItems separa os dias, e quem não tem data segue o dia anterior', () => {
  const at = (id: number, sentAt?: string): ChatMessage => ({ ...me(id), sentAt })
  const { items } = start([
    at(1),
    at(2, '2026-01-02T10:00:00Z'),
    at(3),
    at(4, '2026-01-03T00:00:00Z'),
    at(5, 'inválida'),
  ])
  const day = (d: number) => Date.UTC(2026, 0, d)
  expect(groupItems(items, true).map((g) => [g.items.map((i) => i.id), g.day])).toEqual([
    [[1], undefined],
    [[2, 3], day(2)],
    [[4, 5], day(3)],
  ])
  expect(dayOf(new Date(2026, 0, 2, 23, 59).getTime(), false)).toBe(day(2))
})

it('a data que muda na confirmação do servidor não move a mensagem', () => {
  const before = start([{ ...me(1), sentAt: 1000 }])
  const after = nextView(before, [{ ...me(1), sentAt: 2000 }], false, true)
  expect(after.items[0]).toMatchObject({
    key: before.items[0].key,
    sentAt: 2000,
    origin: undefined,
  })
})
