export interface Part {
  text: string
  href?: string
}

const ADDRESS = /https?:\/\/[^\s<>"]+/gi

/** Separa os endereços do resto do texto. A pontuação do fim da frase não entra no link. */
export function splitLinks(text: string): Part[] {
  const parts: Part[] = []
  let end = 0
  for (const match of text.matchAll(ADDRESS)) {
    const address = trimEnd(match[0])
    if (!isAddress(address)) continue
    if (match.index > end) parts.push({ text: text.slice(end, match.index) })
    parts.push({ text: address, href: address })
    end = match.index + address.length
  }
  if (end < text.length) parts.push({ text: text.slice(end) })
  return parts
}

function trimEnd(address: string) {
  let end = address.length
  for (; end > 0; end--) {
    const last = address[end - 1]
    // o parêntese é do endereço quando abriu dentro dele
    if (
      last === ')' &&
      address.slice(0, end - 1).split('(').length > address.slice(0, end - 1).split(')').length
    )
      break
    if (!/[.,;:!?'*_)\]}…”’]/.test(last)) break
  }
  return address.slice(0, end)
}

function isAddress(text: string) {
  try {
    return !!new URL(text).hostname
  } catch {
    return false
  }
}
