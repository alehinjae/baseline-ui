import { flatten, measureContrast } from '../../../scripts/contrast.mjs'
import primitivos from '../../../tokens/primitives.json'
import escuro from '../../../tokens/semantic.dark.json'
import claro from '../../../tokens/semantic.light.json'

interface Token {
  path: string
  value: unknown
}

const todos = flatten(primitivos) as Token[]
const variavel = (token: string) => `var(--bl-${token.replaceAll('.', '-')})`

/** Tokens de um grupo (`space`, `radius`…), com o nome curto e a variável CSS. */
export const grupo = (nome: string) =>
  todos
    .filter(({ path }) => path.startsWith(`${nome}.`))
    .map(({ path, value }) => ({
      nome: path.slice(nome.length + 1),
      token: path,
      valor: String(value),
      variavel: variavel(path),
    }))

/** “6 tamanhos e 4 pesos” */
export const resumoDaTipografia = `${grupo('font-size').length} tamanhos e ${grupo('font-weight').length} pesos`

/** Escalas de cor, uma por matiz. Branco e preto, sem escala, ficam de fora. */
const cores = grupo('color').filter(({ nome }) => nome.includes('.'))
export const escalas = [...new Set(cores.map(({ nome }) => nome.split('.')[0]))].map((matiz) => ({
  matiz,
  cores: cores.filter(({ nome }) => nome.startsWith(`${matiz}.`)),
}))

interface Par {
  fg: string
  bg: string
  min: number
  context: string
  ratio: number
}

const noEscuro = measureContrast(primitivos, escuro) as Par[]

// arredonda para baixo: 4,49 não pode aparecer como 4,5
const numero = (valor: number) =>
  (Math.floor(valor * 10) / 10).toLocaleString('pt-BR', { minimumFractionDigits: 1 })

export const pares = (measureContrast(primitivos, claro) as Par[]).map((par, i) => ({
  ...par,
  uso: par.context[0].toUpperCase() + par.context.slice(1),
  ehTexto: par.min >= 4.5,
  corFrente: variavel(par.fg),
  corFundo: variavel(par.bg),
  claro: numero(par.ratio),
  escuro: numero(noEscuro[i].ratio),
  minimo: numero(par.min),
}))
