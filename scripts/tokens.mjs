// Leitura, validação e CSS dos tokens W3C. Usado por build-tokens.mjs (o
// baseline-ui) e por theme.mjs (a marca de um produto): as duas saídas seguem
// as mesmas regras e a mesma ordem de camadas.

// Toda folha de estilo do baseline-ui começa por esta linha: quem a declara
// primeiro fixa a ordem, então não importa qual arquivo o produto importa antes
// (ADR 0019).
export const LAYERS = '@layer baseline.tokens, baseline.theme, baseline.base, baseline.components;'

// Percorre a árvore W3C e devolve uma lista plana:
// { path: 'color.zinc.900', type: 'color', value: '#18181b' }
// $type declarado num grupo é herdado pelos filhos (regra da spec).
export function flatten(node, path = [], inheritedType = null) {
  const type = node.$type ?? inheritedType
  if ('$value' in node) return [{ path: path.join('.'), type, value: node.$value }]
  return Object.entries(node)
    .filter(([key]) => !key.startsWith('$'))
    .flatMap(([key, child]) => flatten(child, [...path, key], type))
}

export const cssVar = (path) => `--bl-${path.replaceAll('.', '-')}`

const isAlias = (value) => typeof value === 'string' && /^\{[^}]+\}$/.test(value)

// Serializa um $value literal para CSS conforme o $type.
function toCss({ type, value, path }) {
  switch (type) {
    case 'color':
    case 'dimension':
    case 'duration':
      return value
    case 'fontWeight':
    case 'number':
      return String(value)
    case 'cubicBezier':
      return `cubic-bezier(${value.join(', ')})`
    case 'fontFamily':
      // nomes com espaço precisam de aspas no CSS
      return value.map((f) => (f.includes(' ') ? `'${f}'` : f)).join(', ')
    case 'shadow':
      return value
        .map((s) => `${s.offsetX} ${s.offsetY} ${s.blur} ${s.spread} ${s.color}`)
        .join(', ')
    default:
      throw new Error(`Token '${path}' tem $type desconhecido: ${type}`)
  }
}

// @media e @container não aceitam var(): estes só existem no JSON
const inCss = ({ path }) => !path.startsWith('breakpoint.')

export function primitiveDecls(tokens) {
  for (const t of tokens) {
    if (isAlias(t.value)) throw new Error(`Primitivo '${t.path}' não pode ser alias`)
  }
  return tokens.filter(inCss).map((t) => ({ path: t.path, css: toCss(t) }))
}

// Semânticos: todo valor é alias para um primitivo existente, e os dois modos
// têm as mesmas chaves. Sem isso, uma cor do claro valeria também no escuro.
export function semanticDecls(light, dark, primitivePaths) {
  const decls = (tree, mode) =>
    flatten(tree).map(({ path, value }) => {
      if (!isAlias(value)) {
        throw new Error(`Semântico '${path}' (${mode}) deve ser alias {caminho}, achou: ${value}`)
      }
      const target = value.slice(1, -1)
      if (!primitivePaths.has(target)) {
        throw new Error(
          `Semântico '${path}' (${mode}) aponta para primitivo inexistente: ${target}`,
        )
      }
      return { path, css: `var(${cssVar(target)})` }
    })
  const modes = { light: decls(light, 'light'), dark: decls(dark, 'dark') }
  const missing = (from, to) => from.filter((a) => !to.some((b) => a.path === b.path))
  const onlyOne = [...missing(modes.light, modes.dark), ...missing(modes.dark, modes.light)]
  if (onlyOne.length) {
    throw new Error(
      `Token semântico precisa existir no claro e no escuro: ${onlyOne.map((t) => t.path).join(', ')}`,
    )
  }
  return modes
}

export const lines = (decls) => decls.map((t) => `${cssVar(t.path)}: ${t.css};`).join('\n')

// Os modos. Sem data-bl-theme no <html>, o tema segue o sistema; com
// "light" ou "dark", o app força um deles. O 'light' explícito precisa vencer a
// media query do sistema escuro: por isso o :not() nela e o bloco próprio.
export const modeBlocks = (root, { light, dark }) => `
${root}[data-bl-theme='light'] {
${lines(light)}
}

@media (prefers-color-scheme: dark) {
  ${root}:not([data-bl-theme='light']) {
${lines(dark)}
  }
}

${root}[data-bl-theme='dark'] {
${lines(dark)}
}`
