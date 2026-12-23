// A lista de exceções de um produto (ADR 0032). Duas partes:
//   debt      o que já existia quando a conferência entrou; só pode diminuir
//   approved  o que o dono do produto aceitou, cada item com o motivo
// As contagens são por regra, arquivo e trecho, sem número de linha: mexer em
// outra parte do arquivo não muda nada, e uma segunda peça igual aparece.
const SEP = ' | '
export const keyOf = (p) => [p.file, p.rule, p.what].join(SEP)

export function countProblems(problems) {
  const counts = {}
  for (const p of problems) counts[keyOf(p)] = (counts[keyOf(p)] ?? 0) + 1
  return Object.fromEntries(Object.entries(counts).sort(([a], [b]) => (a < b ? -1 : 1)))
}

const approvedCounts = (list) =>
  Object.fromEntries((list.approved ?? []).map((a) => [keyOf(a), a.count ?? 1]))

/** Erros de preenchimento da própria lista. */
export function inspectList(list) {
  const errors = []
  for (const [key, n] of Object.entries(list.debt ?? {}))
    if (key.split(SEP).length < 3 || !Number.isInteger(n) || n < 1)
      errors.push(`debt inválido: ${key}`)
  for (const a of list.approved ?? []) {
    if (!a.file || !a.rule || !a.what)
      errors.push(`approved sem file, rule ou what: ${JSON.stringify(a)}`)
    if (String(a.reason ?? '').trim().length < 15) errors.push(`approved sem motivo: ${keyOf(a)}`)
  }
  return errors
}

/** fresh: problemas que a lista não cobre; listed diz quantos iguais ela aceita. stale: itens que sobraram na lista. */
export function compare(problems, list) {
  const approved = approvedCounts(list)
  const allowed = { ...list.debt }
  for (const [key, n] of Object.entries(approved)) allowed[key] = (allowed[key] ?? 0) + n
  const now = countProblems(problems)
  // sem número de linha não dá para saber qual dos iguais é o novo: mostra todos
  const fresh = problems
    .filter((p) => now[keyOf(p)] > (allowed[keyOf(p)] ?? 0))
    .map((p) => ({ ...p, listed: allowed[keyOf(p)] ?? 0 }))
  const stale = Object.entries(allowed)
    .filter(([key, n]) => (now[key] ?? 0) < n)
    .map(([key, n]) => ({ key, allowed: n, now: now[key] ?? 0 }))
  return { fresh, stale }
}

/** Tira do debt o que já foi resolvido. Nunca acrescenta. */
export function shrink(problems, list) {
  const now = countProblems(problems)
  const approved = approvedCounts(list)
  const debt = {}
  for (const [key, n] of Object.entries(list.debt ?? {})) {
    const left = Math.min(n, Math.max(0, (now[key] ?? 0) - (approved[key] ?? 0)))
    if (left) debt[key] = left
  }
  return { ...list, debt }
}

/** O que cresceu em relação a uma versão anterior da lista. */
export function growth(before, after) {
  const grew = []
  for (const part of [(l) => l.debt ?? {}, approvedCounts])
    for (const [key, n] of Object.entries(part(after)))
      if (n > (part(before)[key] ?? 0)) grew.push(key)
  return grew
}
