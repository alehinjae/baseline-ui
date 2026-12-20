import { preencher } from './tipos'

/**
 * Para ilhas React: recebe o `dicionario` que a página Astro montou e devolve
 * `t` e `m`, como `textos()` faz nas páginas.
 */
export function usarTextos(dicionario: Record<string, string>) {
  const texto = (chave: string) => {
    const achado = dicionario[chave]
    if (achado === undefined) throw new Error(`Texto fora do dicionário desta ilha: ${chave}`)
    return achado
  }
  return {
    t: (chave: string, valores?: Record<string, string | number>) =>
      preencher(texto(chave), valores),
    m: (...chaves: string[]) => ({ 'data-texto': chaves.map((c) => (texto(c), c)).join(' ') }),
  }
}
