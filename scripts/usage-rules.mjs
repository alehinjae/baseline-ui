// O que um produto não pode fazer na tela dele quando usa o baseline-ui (ADR 0032).
// Usado pelo comando baseline-check e testado em usage-rules.test.mjs.
//
// Peça feita à mão:
//   raw-element         elemento comum onde já existe componente
//   fake-control        role ou onClick que transforma um elemento comum em controle
//   other-library       componente de outra biblioteca de interface
// Visual inventado:
//   component-override  estilo por cima de um componente; só posição e tamanho externo passam
//   invented-look       fundo, borda, sombra ou contorno numa peça que não é do baseline-ui
//   inline-style        o mesmo, no atributo style
//   raw-value           cor, letra, tempo ou curva fora dos tokens
//   unknown-token       token --bl-* que não existe: o navegador ignora sem avisar
import { parse } from '@babel/parser'
import postcss from 'postcss'
import { COLOR, EASING, TIME } from './css-rules.mjs'

export const RULES = [
  'raw-element',
  'fake-control',
  'other-library',
  'component-override',
  'invented-look',
  'inline-style',
  'raw-value',
  'unknown-token',
]

const INSTEAD = {
  button:
    'Button; no meio de uma frase, InlineButton; para marcar opções, ToggleGroup ou OptionList; para remover, Chip',
  input: 'Field.Control, Checkbox, Switch ou NumberField',
  'input[type=radio]': 'ToggleGroup, para poucas opções; Select, para mais',
  'input[type=checkbox]': 'Checkbox ou Switch',
  'input[type=number]': 'NumberField',
  select: 'Select',
  textarea: 'Field.Control com render={<textarea />}',
  table: 'Table',
  details: 'Accordion',
  dialog: 'Dialog ou Drawer',
  progress: 'Progress',
  meter: 'Progress',
  marquee: 'Carousel',
  style: 'um arquivo .css, que esta conferência lê',
}
const CONTROL_ROLES = new Set(
  'button checkbox combobox dialog listbox menu menuitem option progressbar radio radiogroup slider spinbutton switch tab tablist tooltip'.split(
    ' ',
  ),
)
const LIBRARIES =
  /^(@base-ui|@radix-ui|@mui|@chakra-ui|@headlessui|@mantine|@fluentui|@heroui|@nextui-org|@ark-ui|@ariakit|react-aria-components|react-bootstrap|antd|radix-ui|semantic-ui-react|primereact|vaul|cmdk|sonner)(\/|$)/

// Onde a peça fica e quanto ocupa é decisão da tela. Como ela é, não.
const PLACEMENT =
  /^(position|inset.*|top|right|bottom|left|z-index|margin.*|(min-|max-)?(width|height|inline-size|block-size)|flex|flex-grow|flex-shrink|flex-basis|order|align-self|justify-self|place-self|grid-(area|row|column).*|display|visibility|overflow.*|overscroll-behavior.*|scroll-margin.*|white-space|container.*)$/
const LOOK =
  /^(background.*|border(?!-(collapse|spacing)$).*|outline.*|box-shadow|filter|backdrop-filter|mask.*|text-shadow|accent-color|appearance)$/
const NOTHING = /^(0|0px|none|transparent|inherit|initial|unset|revert|revert-layer)$/
const TYPE = /^(font|font-size|font-family|font-weight|line-height)$/
const FREE_TYPE = /^(inherit|initial|unset|revert|0|normal)$/

const kebab = (name) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)
const clean = (text) => text.replace(/\s+/g, ' ').trim()

/** Valor que não veio de token: devolve o pedaço que sobra, ou null. */
function looseValue(property, value) {
  const rest = value.replace(/var\(\s*--[\w-]+\s*\)/g, '')
  if (!/^(content|grid-template-areas|grid-area|animation-name|font-family)$/.test(property)) {
    for (const pattern of [COLOR, TIME, EASING]) {
      const found = rest.replace(/url\([^)]*\)/g, '').match(pattern)
      if (found && !/^0m?s$/.test(found[0])) return found[0]
    }
  }
  if (TYPE.test(property) && /[\w%]/.test(rest) && !FREE_TYPE.test(rest.trim())) {
    if (!/^calc\([^a-z%]*\)$/.test(rest.trim())) return rest.trim()
  }
  if (/^(border.*radius|gap|row-gap|column-gap|padding.*|box-shadow)$/.test(property)) {
    const found = rest.match(/(?<![\w.-])\d*\.?\d*[1-9]\d*(?:px|rem|em|pt)\b/)
    if (found) return found[0]
  }
  return null
}

function walk(node, visit, parents = []) {
  if (!node || typeof node.type !== 'string') return
  visit(node, parents)
  const next = [...parents, node]
  for (const [key, value] of Object.entries(node)) {
    if (/^(loc|leadingComments|trailingComments|innerComments|extra)$/.test(key)) continue
    if (Array.isArray(value)) for (const child of value) walk(child, visit, next)
    else if (value && typeof value === 'object') walk(value, visit, next)
  }
}

const jsxName = (n) =>
  n.type === 'JSXMemberExpression' ? `${jsxName(n.object)}.${n.property.name}` : n.name
const attribute = (element, name) =>
  element.attributes.find((a) => a.type === 'JSXAttribute' && a.name.name === name)
const literal = (attr) =>
  attr?.value?.type === 'StringLiteral'
    ? attr.value.value
    : attr?.value?.expression?.type === 'StringLiteral'
      ? attr.value.expression.value
      : null

/** Classes escritas no código, mesmo dentro de ternário ou de modelo de texto. */
function classNames(attr) {
  const found = []
  if (attr)
    walk(attr, (n, parents) => {
      const tested = parents.some(
        (p, i) => p.type === 'ConditionalExpression' && p.test === (parents[i + 1] ?? n),
      )
      if (tested) return
      if (n.type === 'StringLiteral') found.push(n.value)
      if (n.type === 'TemplateElement') found.push(n.value.cooked ?? '')
      // CSS Modules: className={estilo.cartao}
      if (n.type === 'MemberExpression' && !n.computed) found.push(n.property.name)
    })
  return found.flatMap((text) => text.split(/\s+/)).filter(Boolean)
}

/** Lê um arquivo de tela. `styled` recebe as classes postas em componentes. */
function inspectCode(file, source, styled) {
  const problems = []
  const ast = parse(source, {
    sourceType: 'module',
    errorRecovery: true,
    plugins: ['jsx', ...(/\.[cm]?tsx?$/.test(file) ? ['typescript'] : []), 'decorators-legacy'],
  })
  const add = (rule, node, what, why) =>
    problems.push({ rule, file, line: node.loc.start.line, what, why })
  const components = new Set()

  walk(ast.program, (node, parents) => {
    if (node.type === 'ImportDeclaration' && node.importKind !== 'type') {
      if (node.source.value === 'baseline-ui')
        for (const s of node.specifiers) components.add(s.local.name)
      if (LIBRARIES.test(node.source.value))
        add(
          'other-library',
          node,
          node.source.value,
          'use o componente do baseline-ui; se ele não existe, peça lá',
        )
    }
    if (
      node.type === 'CallExpression' &&
      /^(createElement|jsx|jsxs|cloneElement)$/.test(node.callee.property?.name ?? node.callee.name)
    ) {
      const tag = node.arguments[0]?.type === 'StringLiteral' ? node.arguments[0].value : null
      if (INSTEAD[tag]) add('raw-element', node, `<${tag}>`, `use ${INSTEAD[tag]}`)
    }
    if (node.type !== 'JSXOpeningElement') return
    const name = jsxName(node.name)
    const isComponent = components.has(name.split('.')[0])
    if (isComponent) for (const c of classNames(attribute(node, 'className'))) styled.add(c)

    // render={<textarea />} troca o elemento de um componente, que continua dando visual e teclado
    const rendered = parents.some(
      (p, i) =>
        p.type === 'JSXAttribute' &&
        p.name.name === 'render' &&
        parents[i - 1]?.type === 'JSXOpeningElement' &&
        components.has(jsxName(parents[i - 1].name).split('.')[0]) &&
        !parents.slice(i).some((q) => q.type === 'JSXElement' && q.openingElement !== node),
    )
    if (rendered) for (const c of classNames(attribute(node, 'className'))) styled.add(c)

    if (/^[a-z]/.test(name) && !rendered) {
      const type = literal(attribute(node, 'type'))
      const key = name === 'input' && INSTEAD[`input[type=${type}]`] ? `input[type=${type}]` : name
      const free = name === 'input' && ['hidden', 'file'].includes(type)
      if (INSTEAD[key] && !free) add('raw-element', node, `<${key}>`, `use ${INSTEAD[key]}`)
      else if (!INSTEAD[key]) {
        const role = literal(attribute(node, 'role'))
        if (CONTROL_ROLES.has(role))
          add('fake-control', node, `<${name} role="${role}">`, 'use o componente com esse papel')
        else if (attribute(node, 'onClick') && !/^(a|area|label)$/.test(name))
          add('fake-control', node, `<${name} onClick>`, 'só um Button ou um link recebe clique')
      }
    }

    const style = attribute(node, 'style')?.value?.expression
    if (style && (isComponent || /^[a-z]/.test(name))) {
      if (style.type !== 'ObjectExpression') {
        if (isComponent)
          add('inline-style', node, `<${name}> style`, 'o valor não dá para conferir')
      } else
        for (const p of style.properties) {
          const property = p.key && kebab(String(p.key.name ?? p.key.value))
          if (!property || property.startsWith('--')) {
            if (property?.startsWith('--bl-'))
              add(
                'inline-style',
                p,
                `<${name}> ${property}`,
                'token se muda na marca, e não na tela',
              )
            continue
          }
          const text = p.value?.type === 'StringLiteral' ? p.value.value : null
          if (text !== null && LOOK.test(property) && NOTHING.test(text) && !isComponent) continue
          if (
            !PLACEMENT.test(property) &&
            (isComponent || LOOK.test(property) || TYPE.test(property))
          )
            add('inline-style', p, `<${name}> ${property}`, 'o visual vem do componente e da marca')
        }
    }
  })
  return problems
}

/** Última parte do seletor: é ela que recebe o estilo. */
const subject = (selector) => {
  const plain = selector.replace(/:(?:not|has)\((?:[^()]|\([^()]*\))*\)/g, '')
  return plain.split(/\s*[>+~]\s*|\s+(?![^([]*[)\]])/).at(-1)
}

function inspectStyles(file, source, { styled, tokens }) {
  const root = postcss.parse(source, { from: file, map: false })
  // a marca é gerada por baseline-theme, que já confere cor e contraste
  let brand = false
  root.walkAtRules('layer', (r) => {
    if (/^baseline\.theme$/.test(r.params) && r.nodes) brand = true
  })
  if (brand) return []

  const problems = []
  root.walkDecls((decl) => {
    const rule = decl.parent
    if (rule.type !== 'rule') return
    if (rule.parent?.type === 'atrule' && /keyframes$/.test(rule.parent.name)) return
    const property = decl.prop.toLowerCase()
    const value = clean(decl.value)
    const line = decl.source.start.line
    const add = (name, what, why) =>
      problems.push({ rule: name, file, line, what: clean(what), why })

    for (const [, token] of value.matchAll(/var\(\s*(--bl-[\w-]+)/g))
      if (!tokens.has(token)) add('unknown-token', token, 'não existe no baseline-ui')

    for (const selector of rule.selectors) {
      const target = subject(selector)
      const own = [...target.matchAll(/\.([\w-]+)/g)].map((m) => m[1])
      const component = /\.bl-|\[data-bl-(?!theme)/.test(target) || own.some((c) => styled.has(c))
      if (component) {
        if (
          property.startsWith('--bl-') ||
          (!PLACEMENT.test(property) && !property.startsWith('--'))
        )
          add(
            'component-override',
            `${selector} { ${property} }`,
            'use uma variante; se falta, peça no baseline-ui',
          )
        continue
      }
      // fora do arquivo de marca, a troca escaparia da conferência de contraste
      if (property.startsWith('--bl-')) {
        add('component-override', `${selector} { ${property} }`, 'token se muda na marca')
        continue
      }
      if (
        LOOK.test(property) &&
        !NOTHING.test(value) &&
        !/^(html|body|:root|:focus-visible)$/.test(target)
      )
        add(
          'invented-look',
          `${selector} { ${property} }`,
          'use Card, Alert, Badge ou outro componente',
        )
    }
    const loose = looseValue(property, value)
    if (loose)
      add('raw-value', `${clean(rule.selector)} { ${property}: ${loose} }`, 'use var(--bl-*)')
  })
  return problems
}

/** files: [{ file, source }]. Devolve [{ rule, file, line, what, why }]. */
export function inspectUsage(files, { tokens }) {
  const styled = new Set()
  const problems = []
  const read = (inspect, { file, source }) => {
    try {
      return inspect()
    } catch (error) {
      // arquivo que não dá para ler não pode passar como conferido
      throw new Error(`${file}: ${error.reason ?? error.message}`, { cause: source ? error : null })
    }
  }
  for (const f of files.filter((f) => /\.[cm]?[jt]sx?$/.test(f.file)))
    problems.push(...read(() => inspectCode(f.file, f.source, styled), f))
  for (const f of files.filter((f) => f.file.endsWith('.css')))
    problems.push(...read(() => inspectStyles(f.file, f.source, { styled, tokens }), f))
  return problems
}

export const tokensIn = (css) => new Set(css.match(/--bl-[\w-]+(?=\s*:)/g) ?? [])
