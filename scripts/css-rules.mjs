// O que o CSS de um componente pode ter. Usado pelo build (check-css.mjs) e
// testado em css-rules.test.mjs. Confere, em cada declaração:
// 1. cor, px/rem, duração, curva, peso, altura de linha e z-index vêm de token;
// 2. o token existe, e a cor é semântica (color.text), nunca bruta (color.zinc.900);
// 3. @media e @container só usam larguras de breakpoint.*.
import { cssVar, flatten } from './tokens.mjs'

// Exceções, cada uma com o motivo. Linhas de 1px não entram: são a linha fina
// do CSS, e nenhuma marca muda isso (ADR 0011).
export const ALLOWED = {
  'Accordion: 2px': 'traço da seta, desenhado dentro do próprio componente',
  'Dialog: rgba(0, 0, 0, 0.4)': 'escurece a página atrás; é igual nos dois modos',
  'Drawer: rgba(0, 0, 0, 0.4)': 'escurece a página atrás; é igual nos dois modos',
  'Progress: 6px': 'altura da barra, só existe aqui',
  'Spinner: 2px': 'traço do círculo, proporcional ao tamanho',
  'Spinner: 3px': 'traço do círculo, proporcional ao tamanho',
  'ScrollArea: black': 'máscara de opacidade: só o canal alfa conta, a cor não aparece',
  'press: -2px': 'o recuo do clique, igual em toda peça e em toda marca (ADR 0037)',
  'Switch: 2px': 'folga entre o botão e o trilho',
}

export const COLOR =
  /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|hwb|oklch|oklab|lch|lab)\([^)]*\)|\b(?:white|black|red|blue|green|gray|grey|orange|yellow|purple|pink)\b/gi
const LENGTH = /(?<![\w.-])-?\d*\.?\d+(?:px|rem|pt)\b/g
export const TIME = /(?<![\w.-])\d*\.?\d+m?s\b/g
export const EASING = /\b(?:cubic-bezier\([^)]*\)|ease(?:-in-out|-in|-out)?)(?![\w-])/g
const RAW_NUMBER = /^(?:line-height|font-weight|z-index)$/
const FREE = /^-?(?:1px|0(?:px|rem|s|ms)?)$/

/** Devolve { problems, tokens, exceptions } do CSS de um componente. */
export function inspectCss(name, source, { primitives, light }) {
  const raw = flatten(primitives)
  const semantic = flatten(light)
  const byVar = new Map([...raw, ...semantic].map((t) => [cssVar(t.path), t.path]))
  const semanticPaths = new Set(semantic.map((t) => t.path))
  const breakpoints = raw.filter((t) => t.path.startsWith('breakpoint.')).map((t) => t.value)

  const css = source.replace(/\/\*[\s\S]*?\*\//g, '')
  const problems = []
  const tokens = new Set()
  const exceptions = new Set()

  for (const [, variable] of css.matchAll(/var\(\s*(--bl-[\w-]+)/g)) {
    const path = byVar.get(variable)
    if (!path || path.startsWith('breakpoint.')) problems.push(`${variable} não existe em tokens/`)
    else if (path.startsWith('color.') && !semanticPaths.has(path))
      problems.push(`${variable} é cor bruta: uma marca não consegue mudá-la`)
    else tokens.add(path)
  }

  for (const [, property, declared] of css.matchAll(/([\w-]+)\s*:\s*([^;{}]+)(?=[;}])/g)) {
    const value = declared.replace(/var\(\s*--[\w-]+\s*\)/g, '').replace(/\s+/g, ' ')
    const loose = [COLOR, LENGTH, TIME, EASING].flatMap((pattern) => value.match(pattern) ?? [])
    if (RAW_NUMBER.test(property) && /^\s*-?[\d.]+\s*$/.test(value)) loose.push(value.trim())
    for (const found of loose) {
      if (FREE.test(found)) continue
      const key = `${name}: ${found}`
      if (key in ALLOWED) exceptions.add(key)
      else problems.push(`valor solto em ${property}: ${found}`)
    }
  }

  for (const [, query] of css.matchAll(/@(?:media|container)([^{]+)\{/g)) {
    for (const width of query.match(LENGTH) ?? []) {
      if (!breakpoints.includes(width)) problems.push(`largura ${width} não é um breakpoint.*`)
    }
  }
  return { problems, tokens, exceptions }
}
