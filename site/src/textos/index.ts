import manifest from '../../../baseline.manifest.json'
import traducoes from './manifest.en.json'
import type { Area, Entrada, Idioma, Tipo } from './tipos'
import { preencher } from './tipos'

export * from './tipos'

// Cada arquivo de `areas/` é uma parte do site: o cabeçalho, uma página, o rodapé.
const arquivos = import.meta.glob<Record<string, Area>>('./areas/*.ts', { eager: true })

interface Uso {
  summary: string
  useWhen: string[]
  avoidWhen: { when: string; instead: string }[]
  rules: { level: string; rule: string }[]
  keyboard?: { keys: string; action: string }[]
  examples: { title: string }[]
}
const componentesDoManifest = manifest.components as unknown as Record<
  string,
  { usage: Uso; props?: Record<string, { guide?: Record<string, string> }> }
>
const emIngles = traducoes as Record<string, Record<string, string>>

/**
 * O português dos componentes vem do manifest, que os agentes leem pelo MCP. O
 * inglês fica em `manifest.en.json`, achado pelo próprio texto em português: se o
 * manifest muda, a tradução deixa de ser achada e o teste do inglês aponta.
 */
function doManifest(nome: string, tipo: Tipo, pt: string, cenario?: string): Entrada {
  const en = emIngles[nome]?.[pt]
  const e: Entrada = { tipo, pt, en: en || pt }
  if (cenario) e.cenario = cenario
  if (!en)
    e.nota = 'Sem tradução: o texto mudou no manifest ou é novo. Traduza em manifest.en.json.'
  return e
}

const componentes: Area = {
  id: 'componentes',
  ordem: 100,
  nome: 'Componentes',
  grupo: 'Componentes',
  descricao:
    'Nome, resumo, regras, opções e exemplos de cada componente. O português vem do manifest; o inglês, de manifest.en.json.',
  entradas: Object.fromEntries(
    Object.entries(componentesDoManifest).flatMap(([nome, { usage: u, props }]) => {
      const de = (tipo: Tipo, pt: string, cenario?: string) => doManifest(nome, tipo, pt, cenario)
      return [
        [`${nome}.nome`, { tipo: 'nome', pt: nome, en: nome } satisfies Entrada],
        [`${nome}.resumo`, de('descricao', u.summary)],
        ...u.useWhen.map((pt, i) => [`${nome}.quando.${i}`, de('regra', pt, 'Quando usar')]),
        ...u.avoidWhen.flatMap((a, i) => [
          [`${nome}.evitar.${i}`, de('regra', a.when, 'Quando não usar')],
          [`${nome}.evitar.${i}.em-vez`, de('regra', a.instead, 'O que usar no lugar')],
        ]),
        ...u.rules.map((r, i) => [
          `${nome}.regra.${i}`,
          de('regra', r.rule, r.level === 'must' ? 'Obrigatório' : 'Recomendado'),
        ]),
        ...(u.keyboard ?? []).flatMap((k, i) => [
          [`${nome}.tecla.${i}`, de('nome', k.keys, 'Teclado')],
          [`${nome}.tecla.${i}.acao`, de('descricao', k.action, 'Teclado')],
        ]),
        ...u.examples.map((e, i) => [`${nome}.exemplo.${i}`, de('titulo', e.title, 'Exemplo')]),
        ...Object.entries(props ?? {}).flatMap(([prop, p]) =>
          Object.entries(p.guide ?? {}).map(([valor, pt]) => [
            `${nome}.opcao.${prop}.${valor}`,
            de('descricao', pt, `Opção ${prop}="${valor}"`),
          ]),
        ),
      ]
    }),
  ),
}

/** Na ordem de leitura do site: o topo, as páginas, o rodapé, e o que vem de fora. */
export const areas: Area[] = [
  ...Object.values(arquivos).flatMap((modulo) => Object.values(modulo)),
  componentes,
].sort((a, b) => a.ordem - b.ordem)

const porChave = new Map(
  areas.flatMap((area) =>
    Object.entries(area.entradas).map(([chave, entrada]) => [`${area.id}.${chave}`, entrada]),
  ),
)

export function entrada(chave: string): Entrada {
  const achada = porChave.get(chave)
  // um texto fora do catálogo não chega ao site: o build para aqui
  if (!achada) throw new Error(`Texto fora do catálogo: ${chave}`)
  return achada
}

/**
 * `t` dá o texto no idioma da página; `m` marca o elemento com a chave, para o
 * modo textos e para a contagem de onde cada texto aparece.
 */
export function textos(idioma: Idioma) {
  return {
    t: (chave: string, valores?: Record<string, string | number>) =>
      preencher(entrada(chave)[idioma], valores),
    m: (...chaves: string[]) => ({ 'data-texto': chaves.map((c) => (entrada(c), c)).join(' ') }),
    /** para textos que a tela não mostra: rótulos, título da aba, buscadores */
    oculto: (...chaves: string[]) => ({
      'data-texto-oculto': chaves.map((c) => (entrada(c), c)).join(' '),
    }),
  }
}

/**
 * Os textos de uma área num objeto simples, para uma ilha React: ela recebe só o
 * que usa, e não o catálogo inteiro. Use com `usarTextos` de `./cliente`.
 */
export function dicionario(idioma: Idioma, ...prefixos: string[]): Record<string, string> {
  const achados = [...porChave].filter(([chave]) =>
    prefixos.some((p) => chave === p || chave.startsWith(`${p}.`)),
  )
  if (achados.length === 0) throw new Error(`Nenhum texto com o prefixo ${prefixos.join(', ')}`)
  return Object.fromEntries(achados.map(([chave, e]) => [chave, e[idioma]]))
}

export interface EntradaParaLer extends Entrada {
  chave: string
  area: string
}

/** O catálogo inteiro, para a página Textos e para o modo textos. */
export const catalogo = areas.map(({ entradas, ...area }) => ({
  ...area,
  entradas: Object.entries(entradas).map(([chave, e]): EntradaParaLer => ({
    ...e,
    chave: `${area.id}.${chave}`,
    area: area.id,
  })),
}))
export type Catalogo = typeof catalogo
