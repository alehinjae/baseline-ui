import manifestJson from '../../../baseline.manifest.json'
import { traduzirCodigo } from '../textos/exemplos'
import dicionarioDosExemplos from '../textos/exemplos.en.json'
import type { Idioma } from '../textos/tipos'

// O manifest é a única fonte: nenhum nome de componente aparece neste site.

export interface Exemplo {
  title: string
  file: string
}

export interface Prop {
  values: (string | number | boolean)[]
  default?: string | number | boolean
  on?: string
  guide?: Record<string, string>
}

export interface Componente {
  kind: 'single' | 'compound'
  base: string | null
  /** ocupa a página inteira: no site, aparece numa página própria */
  page?: boolean
  usage: {
    summary: string
    useWhen: string[]
    avoidWhen: { when: string; instead: string; component?: string }[]
    rules: { level: 'must' | 'should'; rule: string }[]
    keyboard?: { keys: string; action: string }[]
    examples: Exemplo[]
  }
  parts?: Record<string, { styled: boolean; cssClass?: string }>
  props?: Record<string, Prop>
  states: string[]
  tokens: string[]
}

const manifest = manifestJson as unknown as {
  version: string
  components: Record<string, Componente>
}

export const versao = manifest.version

export const componentes = Object.entries(manifest.components)
  .map(([nome, dados]) => ({ nome, ...dados }))
  .sort((a, b) => a.nome.localeCompare(b.nome))

export const endereco = (nome: string) => `/componentes/${nome.toLowerCase()}/`

/** Página que mostra só o exemplo, para os que criam a própria moldura. */
export const enderecoDaTela = (arquivo: string) =>
  `/telas/${arquivo.replace(/^examples\/|\.tsx$/g, '').toLowerCase()}/`

const codigos = import.meta.glob<string>('../../../examples/**/*.tsx', {
  query: '?raw',
  import: 'default',
  eager: true,
})

export function codigoDe(arquivo: string, idioma: Idioma = 'pt') {
  const codigo = codigos[`../../../${arquivo}`]
  if (!codigo) throw new Error(`exemplo do manifest não encontrado: ${arquivo}`)
  const limpo = codigo.replaceAll('\r\n', '\n').trimEnd()
  return idioma === 'en' ? traduzirCodigo(limpo, dicionarioDosExemplos) : limpo
}
