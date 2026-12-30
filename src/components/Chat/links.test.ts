import { describe, expect, it } from 'vitest'
import { splitLinks } from './links'

const links = (text: string) => splitLinks(text).flatMap((p) => p.href ?? [])

describe('splitLinks', () => {
  it('separa o endereço e devolve o texto inteiro', () => {
    const text = 'Veja https://exemplo.com/a?b=1, e http://exemplo.org.'
    expect(links(text)).toEqual(['https://exemplo.com/a?b=1', 'http://exemplo.org'])
    expect(
      splitLinks(text)
        .map((p) => p.text)
        .join(''),
    ).toBe(text)
  })

  it('o parêntese só fica quando é do endereço', () => {
    expect(links('(https://exemplo.com/a)')).toEqual(['https://exemplo.com/a'])
    expect(links('https://exemplo.com/a_(b).')).toEqual(['https://exemplo.com/a_(b)'])
  })

  it('só http e https viram link', () => {
    for (const text of ['javascript:alert(1)', 'exemplo.com', 'https://', 'https://...', ''])
      expect(links(text)).toEqual([])
  })
})
