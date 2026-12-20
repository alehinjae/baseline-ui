import fonte from '../../../docs/guarantees.json'

export interface Garantia {
  title: string
  guarantee: string
  check: 'build' | 'browser'
  source: string
  /** o componente da garantia; vazio quando ela vale para todos */
  componente?: string
  /** a chave da garantia na área `qualidade` do catálogo de textos */
  chave: string
}

const kebab = (texto: string) => texto.replace(/[A-Z]/g, (letra) => `-${letra.toLowerCase()}`)

/** As garantias de `docs/guarantees.json`, na ordem do arquivo. */
export const garantias: Garantia[] = Object.entries(fonte)
  .filter(([chave]) => !chave.startsWith('$'))
  .flatMap(([grupo, itens]) =>
    Object.entries(itens as Record<string, Omit<Garantia, 'componente' | 'chave'>>).map(
      ([id, item]) => {
        if (item.check !== 'build' && item.check !== 'browser')
          throw new Error(`docs/guarantees.json: check inválido em ${grupo}`)
        const componente = grupo === '_global' ? undefined : grupo
        return { ...item, componente, chave: `garantia.${componente ?? 'geral'}.${kebab(id)}` }
      },
    ),
  )
