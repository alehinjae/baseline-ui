import ts from 'typescript'

/**
 * Os exemplos dos componentes são escritos em português, em `examples/`. Em
 * `/en/`, o site usa os mesmos arquivos com os textos trocados pelo dicionário
 * `exemplos.en.json`: o texto em português é a chave.
 */

/** Props que guardam um valor de código, e não um texto para pessoas. */
const NAO_E_TEXTO = new Set([
  'className',
  'variant',
  'size',
  'type',
  'href',
  'src',
  'id',
  'key',
  'name',
  'value',
  'defaultValue',
  'gap',
  'padding',
  'as',
  'role',
  'side',
  'align',
  'orientation',
  'level',
  'narrow',
  'autoComplete',
  'inputMode',
  'lang',
  'dir',
  'target',
  'rel',
  'htmlFor',
  'form',
  'method',
  'action',
  'pattern',
  'mode',
])

export interface Texto {
  /** como escrever o texto novo no código: entre aspas, num template, em JSX ou cru (comentário) */
  escrita: 'aspas' | 'template' | 'jsx' | 'cru'
  /** o texto como a pessoa lê, com os espaços juntados */
  texto: string
  inicio: number
  fim: number
  /** para trocar o texto mantendo as aspas ou os espaços de volta */
  antes: string
  depois: string
}

const temLetra = /\p{L}/u
/** Um valor como `primary` ou `sm` é código; texto tem espaço, acento ou começa em maiúscula. */
const pareceTexto = (s: string) =>
  temLetra.test(s) &&
  !/^\s*</.test(s) && // marcação, como um desenho em SVG
  (/\s/.test(s.trim()) || /[À-ÿ]/.test(s) || /^\p{Lu}/u.test(s))

function nomeDaProp(no: ts.Node): string | undefined {
  let pai = no.parent
  if (pai && ts.isJsxExpression(pai)) pai = pai.parent
  if (pai && ts.isJsxAttribute(pai)) return pai.name.getText()
  if (pai && ts.isPropertyAssignment(pai)) return pai.name.getText().replace(/['"]/g, '')
  return undefined
}

export function textosDoCodigo(codigo: string): Texto[] {
  const arquivo = ts.createSourceFile(
    'x.tsx',
    codigo,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  )
  const achados: Texto[] = []
  const visitar = (no: ts.Node) => {
    if (ts.isImportDeclaration(no)) return
    if (ts.isJsxText(no)) {
      const cru = no.getText()
      const texto = cru.replace(/\s+/g, ' ').trim()
      if (temLetra.test(texto)) {
        const inicio = no.getStart() + cru.indexOf(cru.trim())
        achados.push({
          texto,
          inicio,
          fim: inicio + cru.trim().length,
          antes: '',
          depois: '',
          escrita: 'jsx',
        })
      }
    } else if (ts.isStringLiteral(no) || ts.isNoSubstitutionTemplateLiteral(no)) {
      const prop = nomeDaProp(no)
      const ehChaveDeObjeto = ts.isPropertyAssignment(no.parent) && no.parent.name === no
      if (!ehChaveDeObjeto && !(prop && NAO_E_TEXTO.has(prop)) && pareceTexto(no.text)) {
        const cru = no.getText()
        achados.push({
          texto: no.text,
          inicio: no.getStart(),
          fim: no.getEnd(),
          antes: cru[0]!,
          depois: cru[cru.length - 1]!,
          escrita: 'aspas',
        })
      }
    } else if (ts.isTemplateExpression(no)) {
      for (const parte of [no.head, ...no.templateSpans.map((s) => s.literal)]) {
        if (pareceTexto(parte.text)) {
          // `abc${ ou }abc${ ou }abc`: tira os delimitadores das pontas
          const fecha = ts.isTemplateTail(parte) ? 1 : 2
          achados.push({
            texto: parte.text,
            inicio: parte.getStart() + 1,
            fim: parte.getEnd() - fecha,
            antes: '',
            depois: '',
            escrita: 'template',
          })
        }
      }
    }
    ts.forEachChild(no, visitar)
  }
  visitar(arquivo)
  // comentários também: em `/en/`, o código mostrado não pode ter português
  const vistos = new Set<number>()
  const comentarios = (no: ts.Node) => {
    if (ts.isJsxText(no)) return
    // o TypeScript chama de "trailing" o comentário na mesma linha, como `{/* … */}` no JSX
    const lerComentario = (inicio: number, fim: number, tipo: ts.CommentKind) => {
      if (vistos.has(inicio)) return
      vistos.add(inicio)
      const linha = tipo === ts.SyntaxKind.SingleLineCommentTrivia
      const miolo = codigo.slice(inicio + 2, linha ? fim : fim - 2)
      const texto = miolo.replace(/\s+/g, ' ').trim()
      if (!temLetra.test(texto)) return
      const comeco = inicio + 2 + miolo.indexOf(miolo.trim())
      achados.push({
        texto,
        inicio: comeco,
        fim: comeco + miolo.trim().length,
        antes: '',
        depois: '',
        escrita: 'cru',
      })
    }
    ts.forEachLeadingCommentRange(codigo, no.pos, lerComentario)
    ts.forEachTrailingCommentRange(codigo, no.pos, lerComentario)
    no.getChildren(arquivo).forEach(comentarios)
  }
  comentarios(arquivo)
  return achados
}

function escrever(texto: string, t: Texto) {
  switch (t.escrita) {
    case 'cru':
      return texto
    case 'template':
      return texto.replace(/[`\\]/g, '\\$&').replace(/\$\{/g, '\\${')
    case 'aspas':
      return t.antes === '`'
        ? texto.replace(/[`\\]/g, '\\$&').replace(/\$\{/g, '\\${')
        : texto.replace(/\\/g, '\\\\').replaceAll(t.antes, `\\${t.antes}`)
    case 'jsx':
      return texto.replace(/[{}<>]/g, (c) => `{'${c}'}`)
  }
}

/** O código com cada texto trocado pelo do dicionário. O que não está lá fica como está. */
export function traduzirCodigo(codigo: string, dicionario: Record<string, string>) {
  let saida = codigo
  for (const t of textosDoCodigo(codigo).sort((a, b) => b.inicio - a.inicio)) {
    const en = dicionario[t.texto]
    if (en === undefined) continue
    const novo = escrever(en, t)
    saida = saida.slice(0, t.inicio) + t.antes + novo + t.depois + saida.slice(t.fim)
  }
  return saida
}
