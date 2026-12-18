import { measureContrast } from '../../../scripts/contrast.mjs'
import { cssVar, flatten } from '../../../scripts/tokens.mjs'
import type { Marca } from './marcas'

interface Token {
  path: string
  value: unknown
}

interface Par {
  fg: string
  bg: string
  min: number
  context: string
  ratio: number
}

// arredonda para baixo: 4,49 não pode aparecer como 4,5
const numero = (valor: number) =>
  (Math.floor(valor * 10) / 10).toLocaleString('pt-BR', { minimumFractionDigits: 1 })

/** O que a página Fundamentos mostra, com os valores de uma marca. */
export function fundamentosDe({ primitives, light, dark }: Marca) {
  const todos = flatten(primitives) as Token[]

  /** Tokens de um grupo (`space`, `radius`…), com o nome curto e a variável CSS. */
  const grupo = (nome: string) =>
    todos
      .filter(({ path }) => path.startsWith(`${nome}.`))
      .map(({ path, value }) => ({
        nome: path.slice(nome.length + 1),
        token: path,
        valor: String(value),
        variavel: `var(${cssVar(path)})`,
      }))

  // branco e preto, sem escala, ficam de fora
  const cores = grupo('color').filter(({ nome }) => nome.includes('.'))
  const escalas = [...new Set(cores.map(({ nome }) => nome.split('.')[0]))].map((matiz) => ({
    matiz,
    cores: cores.filter(({ nome }) => nome.startsWith(`${matiz}.`)),
  }))

  const noEscuro = measureContrast(primitives, dark) as Par[]
  const pares = (measureContrast(primitives, light) as Par[]).map((par, i) => ({
    ...par,
    uso: par.context[0].toUpperCase() + par.context.slice(1),
    ehTexto: par.min >= 4.5,
    corFrente: `var(${cssVar(par.fg)})`,
    corFundo: `var(${cssVar(par.bg)})`,
    claro: numero(par.ratio),
    escuro: numero(noEscuro[i].ratio),
    minimo: numero(par.min),
  }))

  return { grupo, escalas, pares }
}
