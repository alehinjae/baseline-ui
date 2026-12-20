// Gera src/tokens.css a partir dos arquivos W3C Design Tokens em tokens/.
//
// Por que um script próprio e não Style Dictionary: o pipeline inteiro cabe
// em poucas linhas legíveis, e entender cada passo é parte do objetivo do
// projeto (ver ADR 0004). Se o número de plataformas de saída crescer
// (iOS, Android...), aí sim uma ferramenta pronta se paga.
//
// Regras que tokens.mjs garante:
// 1. Primitivos nunca são aliases; semânticos são SEMPRE aliases {caminho}
//    para primitivos — a hierarquia de duas camadas é validada, não combinada.
// 2. semantic.light.json e semantic.dark.json têm as mesmas chaves.
// 3. Alias vira var(--bl-...) no CSS — a cadeia semântico→primitivo continua
//    visível no devtools, igual à cadeia de aliases nas Variables do Figma.
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import prettier from 'prettier'
import {
  cssVar,
  flatten,
  LAYERS,
  lines,
  modeBlocks,
  primitiveDecls,
  semanticDecls,
} from './tokens.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const read = (name) => JSON.parse(readFileSync(join(root, 'tokens', name), 'utf8'))

const primitiveTokens = flatten(read('primitives.json'))
const primitives = primitiveDecls(primitiveTokens)
const modes = semanticDecls(
  read('semantic.light.json'),
  read('semantic.dark.json'),
  new Set(primitiveTokens.map((t) => t.path)),
)
const deprecated = Object.entries(read('deprecated.json'))
  .filter(([path]) => !path.startsWith('$'))
  .map(([path, target]) => {
    if (!modes.light.some((t) => t.path === target)) {
      throw new Error(`'${path}' (deprecated.json) aponta para semântico inexistente: ${target}`)
    }
    return { path, css: `var(${cssVar(target)})` }
  })

const css = `/* ARQUIVO GERADO — não edite à mão.
   Fonte: tokens/*.json (formato W3C Design Tokens)
   Gerador: scripts/build-tokens.mjs (npm run tokens)
   É esta mesma fonte JSON que alimenta a ponte com o Figma
   (ver docs/figma/mapeamento-figma.md). */
${LAYERS}

@layer baseline.tokens {
  :root {
    /* camada 1 — primitivos (coleção 'Primitives' no Figma) */
${lines(primitives)}

    /* camada 2 — semânticos, modo claro (coleção 'Semantic', modo 'Light') */
${lines(modes.light)}

    /* nomes antigos, até a 1.0 (tokens/deprecated.json) */
${lines(deprecated)}
  }
${modeBlocks(':root', modes)}

  /* Garantias que nenhuma marca muda: numa camada anterior, !important vence
     até o tema (ADR 0019). */
  @media (pointer: coarse) {
    :root {
      --bl-size-control-sm: var(--bl-size-control-touch) !important;
      --bl-size-control-md: var(--bl-size-control-touch) !important;
    }
  }
  /* as de repetição (spin, loop) ficam de fora: zeradas, piscariam sem parar */
  @media (prefers-reduced-motion: reduce) {
    :root {
      --bl-duration-fast: 0.001ms !important;
      --bl-duration-base: 0.001ms !important;
      --bl-duration-slow: 0.001ms !important;
      --bl-duration-slower: 0.001ms !important;
    }
  }
}
`

const file = join(root, 'src', 'tokens.css')
const config = await prettier.resolveConfig(file)
writeFileSync(file, await prettier.format(css, { ...config, filepath: file }))
console.log(
  `tokens.css gerado: ${primitives.length} primitivos, ${modes.light.length} semânticos × 2 modos`,
)
