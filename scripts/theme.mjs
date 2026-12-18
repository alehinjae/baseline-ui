// Transforma o arquivo de marca de um produto em CSS (ADR 0018).
//
// O arquivo mora no produto. Ele só muda o que é líquido: cores, letra, cantos,
// espaço, sombra, tamanho e movimento. Foco, camadas, alvo de toque e tudo que
// é comportamento são iguais em toda marca.
import { measureContrast } from './contrast.mjs'
import { flatten, LAYERS, lines, modeBlocks, primitiveDecls, semanticDecls } from './tokens.mjs'

const THEMEABLE = [
  'color',
  'space',
  'radius',
  'font',
  'font-size',
  'line-height',
  'font-weight',
  'shadow',
  'size',
  'duration',
  'easing',
]
const PARTS = ['name', 'primitives', 'light', 'dark']

// limites que protegem quem usa, não a aparência
const LIMITS = [
  ['font-size.lg', 16, 'abaixo disso, o iPhone amplia a página quando um campo recebe foco'],
  ['size.control-lg', 44, 'é a altura usada também no toque'],
  ['size.control-sm', 24, 'é o mínimo da WCAG 2.5.8 para um alvo'],
  ['size.control-md', 24, 'é o mínimo da WCAG 2.5.8 para um alvo'],
]

function merge(base, over) {
  if (!over || '$value' in over || '$value' in base) return over ?? base
  const merged = { ...base }
  for (const [key, child] of Object.entries(over)) {
    merged[key] = key in base && !key.startsWith('$') ? merge(base[key], child) : child
  }
  return merged
}

const SHAPES = {
  color: (v) => /^#[0-9a-f]{6}$/i.test(v) || 'uma cor #rrggbb',
  dimension: (v) => /^\d+(\.\d+)?px$/.test(v) || 'uma medida em px, como "8px"',
  duration: (v) => /^\d+(\.\d+)?ms$/.test(v) || 'uma duração em ms, como "150ms"',
  number: (v) => typeof v === 'number' || 'um número',
  fontWeight: (v) => (Number.isInteger(v) && v >= 1 && v <= 1000) || 'um peso, como 600',
  fontFamily: (v) =>
    (Array.isArray(v) && v.length > 0 && v.every((f) => /^[\w\s-]+$/.test(f))) ||
    'uma lista de nomes de fonte',
  cubicBezier: (v) =>
    (Array.isArray(v) && v.length === 4 && v.every(Number.isFinite)) || 'quatro números',
  shadow: (v) =>
    (Array.isArray(v) &&
      v.every(
        (s) =>
          ['offsetX', 'offsetY', 'blur', 'spread'].every((k) => /^-?\d+(\.\d+)?px$/.test(s[k])) &&
          /^#([0-9a-f]{6}|[0-9a-f]{8})$/i.test(s.color),
      )) ||
    'uma lista de sombras',
}

/**
 * Confere a marca e devolve { name, css, contrast, primitives, light, dark }.
 * `core` são os JSON de tokens/. Com `attribute`, a marca só vale em
 * <html data-bl-brand="nome">, para uma página que mostra mais de uma.
 * Lança um Error com todos os problemas, um por linha.
 */
export function compileTheme(theme, core, { attribute = false } = {}) {
  const errors = []
  for (const key of Object.keys(theme)) {
    if (!PARTS.includes(key) && !key.startsWith('$')) errors.push(`campo desconhecido: ${key}`)
  }
  if (!/^[a-z][a-z0-9-]*$/.test(theme.name ?? '')) {
    errors.push('name precisa ter só letras minúsculas, números e hífen')
  }

  const base = flatten(core.primitives)
  const basePaths = new Map(base.map((t) => [t.path, t]))
  // quem só troca a letra do texto espera que os títulos acompanhem
  const font = theme.primitives?.font
  if (font?.sans && !font.heading) {
    const primitives = { ...theme.primitives, font: { ...font, heading: font.sans } }
    theme = { ...theme, primitives }
  }
  // o $type vem do baseline-ui; nas cores novas, do grupo color
  const brand = flatten(theme.primitives ?? {}).map((t) => ({
    ...t,
    type: basePaths.get(t.path)?.type ?? (t.path.startsWith('color.') ? 'color' : t.type),
  }))
  for (const t of brand) {
    const [group] = t.path.split('.')
    const known = basePaths.has(t.path)
    if (!THEMEABLE.includes(group) || t.path === 'size.control-touch') {
      errors.push(`'${t.path}' é igual em toda marca e não pode mudar`)
    } else if (group === 'color' && known) {
      errors.push(`'${t.path}' já existe: dê outro nome à cor da marca e aponte para ela`)
    } else if (group === 'color' && !/^color\.[a-z][a-z0-9-]*(\.[a-z0-9-]+)?$/.test(t.path)) {
      errors.push(`'${t.path}' não é um nome de cor válido`)
    } else if (group !== 'color' && !known) {
      errors.push(`'${t.path}' não existe no baseline-ui: nenhum componente usaria`)
    } else {
      const shape = SHAPES[t.type](t.value)
      if (shape !== true) errors.push(`'${t.path}' precisa ser ${shape}`)
    }
  }
  for (const [path, min, why] of LIMITS) {
    const value = parseFloat(brand.find((t) => t.path === path)?.value)
    if (value < min) errors.push(`'${path}' não pode ser menor que ${min}px: ${why}`)
  }

  const semanticPaths = new Set(flatten(core.light).map((t) => t.path))
  for (const mode of ['light', 'dark']) {
    for (const { path } of flatten(theme[mode] ?? {})) {
      if (!semanticPaths.has(path)) errors.push(`'${path}' (${mode}) não existe no baseline-ui`)
    }
  }
  if (errors.length) throw new Error(errors.join('\n'))

  const paths = new Set([...basePaths.keys(), ...brand.map((t) => t.path)])
  const modes = semanticDecls(theme.light ?? {}, theme.dark ?? {}, paths)

  const primitives = merge(core.primitives, theme.primitives)
  const light = merge(core.light, theme.light)
  const dark = merge(core.dark, theme.dark)
  const contrast = {
    light: measureContrast(primitives, light),
    dark: measureContrast(primitives, dark),
  }
  const low = Object.entries(contrast).flatMap(([mode, pairs]) =>
    pairs
      .filter((p) => !p.ok)
      .map(
        (p) =>
          `contraste ${p.ratio.toFixed(2)} no ${mode}, mínimo ${p.min}: ${p.fg} sobre ${p.bg} (${p.context})`,
      ),
  )
  if (low.length) throw new Error(low.join('\n'))

  const root = attribute ? `:root[data-bl-brand='${theme.name}']` : ':root'
  const css = `/* ARQUIVO GERADO — não edite à mão.
   Marca: ${theme.name} (gerado por baseline-theme) */
${LAYERS}

@layer baseline.theme {
${root} {
${lines([...primitiveDecls(brand), ...modes.light])}
}
${modes.light.length ? modeBlocks(root, modes) : ''}
}
`
  return { name: theme.name, css, contrast, primitives, light, dark }
}
