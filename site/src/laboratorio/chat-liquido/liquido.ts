// Contorno de vários balões como uma massa só.
//
// Cada balão é uma caixa de cantos redondos, descrita pela distância de um
// ponto até a borda dela. Unir as distâncias com um arco dá as três coisas que
// o desenho pede, com a mesma conta: a curva no degrau entre duas mensagens, o
// pescoço quando uma gota chega perto e a fusão quando ela encosta.
//
// Aqui x = 0 é a borda de fora (a da pontinha) e o balão cresce para x < 0. Quem
// desenha espelha para o lado da outra pessoa.

export interface Corpo {
  x0: number
  x1: number
  y0: number
  y1: number
  raio: number
  /** saliências que se mexem por baixo da superfície (quem está digitando) */
  bolhas?: { x: number; y: number; r: number }[]
  /** o campo de texto: pode passar da borda de fora dos balões */
  campo?: boolean
}

/**
 * Como a borda passa de uma mensagem para a outra, no degrau:
 * - desenho: arco de 6 px para dentro, e o raio do balão para fora;
 * - igual: o mesmo arco nos dois sentidos;
 * - continua: os mesmos arcos, e depois a superfície se alisa ao longo do caminho,
 *   como faz a tensão da água. Não há virada brusca entre reta e curva, e um
 *   degrau pequeno vira uma onda, e não um dente.
 */
export type Curva = 'desenho' | 'igual' | 'continua'
const DEGRAU = 6
/** Quantos px do caminho cada ponto leva em conta ao alisar. 1 só tira as marcas da grade. */
const TENSAO: Record<Curva, number> = { desenho: 1, igual: 1, continua: 4 }
/** Alcance do líquido. A parte de fora puxa antes, e a união fecha como um zíper. */
const VISGO_FORA = 26
const VISGO_DENTRO = 14
const CELULA = 2
const ALCANCE = 40

const limitar = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const entre = (a: number, b: number, t: number) => a + (b - a) * t

function unir(a: number, b: number, k: number) {
  const u = Math.max(k - a, 0)
  const v = Math.max(k - b, 0)
  return Math.max(k, Math.min(a, b)) - Math.hypot(u, v)
}

interface Pronto extends Corpo {
  /** raios: cima-dentro, cima-fora, baixo-dentro, baixo-fora */
  r: [number, number, number, number]
  kDentro: number
  kFora: number
  xa: number
  xb: number
}

/** Uma sobra só vira canto redondo na medida em que cabem ele e a curva do degrau. */
const canto = (sobra: number, raio: number, degrau: number) =>
  sobra <= 0 ? 0 : Math.min(raio, (sobra * raio) / (raio + degrau))

function preparar(corpos: Corpo[], visgos: number[], ponta: number, curva: Curva): Pronto[] {
  const prontos = corpos.map((c): Pronto => {
    const raio = Math.max(0, Math.min(c.raio, (c.x1 - c.x0) / 2, (c.y1 - c.y0) / 2))
    return { ...c, raio, r: [raio, raio, raio, raio], kDentro: 0, kFora: 0, xa: 0, xb: 1 }
  })
  prontos.slice(1).forEach((b, i) => {
    const a = prontos[i]
    const vao = b.y0 - a.y1
    // quase toda dentro da outra, a mensagem apagada já não é vizinha
    const contato = (1 - limitar(vao / 6)) * (1 - limitar((-vao - 12) / 18))
    const dentro = a.x0 - b.x0
    const fora = b.x1 - a.x1
    const menor = Math.min(a.raio, b.raio)
    const degrau = curva === 'desenho' ? DEGRAU : menor
    a.r[2] = entre(a.raio, canto(-dentro, a.raio, degrau), contato)
    a.r[3] = entre(a.raio, canto(-fora, a.raio, degrau), contato)
    b.r[0] = entre(b.raio, canto(dentro, b.raio, degrau), contato)
    b.r[1] = entre(b.raio, canto(fora, b.raio, degrau), contato)
    const repouso = (sobra: number) =>
      contato * degrau * limitar(Math.abs(sobra) / (menor + degrau || 1))
    b.kDentro = entre(repouso(dentro), VISGO_DENTRO, visgos[i])
    b.kFora = entre(repouso(fora), VISGO_FORA, visgos[i])
    b.xa = Math.max(a.x0, b.x0)
    b.xb = Math.max(b.xa + 1, Math.min(a.x1, b.x1))
    // o mais estreito entra 1 px no outro, para a emenda não abrir fresta
    if (contato === 1) {
      if (a.x1 - a.x0 <= b.x1 - b.x0) a.y1 = Math.max(a.y1, b.y0 + 1)
      else b.y0 = Math.min(b.y0, a.y1 - 1)
    }
  })
  if (prontos[0]) prontos[0].r[1] = entre(prontos[0].r[1], 0, ponta)
  return prontos
}

function distancia(c: Pronto, x: number, y: number) {
  const px = x - (c.x0 + c.x1) / 2
  const py = y - (c.y0 + c.y1) / 2
  const r = c.r[(py > 0 ? 2 : 0) + (px > 0 ? 1 : 0)]
  const qx = Math.abs(px) - (c.x1 - c.x0) / 2 + r
  const qy = Math.abs(py) - (c.y1 - c.y0) / 2 + r
  let d = Math.min(Math.max(qx, qy), 0) + Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) - r
  for (const b of c.bolhas ?? []) d = unir(d, Math.hypot(x - b.x, y - b.y) - b.r, 8)
  return d
}

// Os 16 jeitos de o contorno cruzar uma célula, com o lado de dentro sempre do
// mesmo lado de quem percorre. C, D, B, E: cima, direita, baixo, esquerda.
type Lado = 'C' | 'D' | 'B' | 'E'
const CRUZAMENTOS: Record<number, [Lado, Lado][]> = {
  1: [['E', 'C']],
  2: [['C', 'D']],
  3: [['E', 'D']],
  4: [['D', 'B']],
  5: [
    ['E', 'C'],
    ['D', 'B'],
  ],
  6: [['C', 'B']],
  7: [['E', 'B']],
  8: [['B', 'E']],
  9: [['B', 'C']],
  10: [
    ['C', 'D'],
    ['B', 'E'],
  ],
  11: [['B', 'D']],
  12: [['D', 'E']],
  13: [['D', 'C']],
  14: [['C', 'E']],
}

export interface Contorno {
  curva: Curva
  corpos: Corpo[]
  /** de 0 a 1, um para cada par de vizinhos: quanto o líquido puxa agora */
  visgos: number[]
  /** de 0 a 1: quanto a pontinha já saiu (ela pede o canto reto) */
  ponta: number
  /** nada é desenhado abaixo daqui */
  fundo: number
  /** leva x para a tela */
  naTela: (x: number) => number
  /** linhas já calculadas: num grupo longo, só as últimas mensagens se mexem */
  memoria: Memoria
}

export type Memoria = Map<number, { chave: string; linha: Float64Array }>

function calcularLinha(perto: Pronto[], x0: number, y: number, nx: number) {
  const linha = new Float64Array(nx)
  for (let i = 0; i < nx; i++) {
    const x = x0 + i * CELULA
    let d = 1e3
    for (const c of perto) {
      const k = entre(c.kDentro, c.kFora, limitar((x - c.xa) / (c.xb - c.xa)))
      // a borda de fora dos balões é reta: o líquido não incha para lá
      if (c.campo) d = Math.max(d, x)
      d = unir(d, distancia(c, x, y), k)
    }
    if (!perto.at(-1)?.campo) d = Math.max(d, x)
    linha[i] = d === 0 ? 1e-6 : d
  }
  return linha
}

type Ponto = [number, number]

/** Redistribui os pontos do contorno fechado, a cerca de 1 px um do outro. */
function reamostrar(pontos: Ponto[]): Ponto[] {
  const trechos = pontos.map(([x, y], i) => {
    const [u, v] = pontos[(i + 1) % pontos.length]
    return Math.hypot(u - x, v - y)
  })
  const total = trechos.reduce((a, b) => a + b, 0)
  const n = Math.max(8, Math.round(total))
  const saida: Ponto[] = []
  let i = 0
  let andado = 0
  for (let k = 0; k < n; k++) {
    const alvo = (k * total) / n
    while (i < pontos.length - 1 && andado + trechos[i] < alvo) andado += trechos[i++]
    const t = trechos[i] ? (alvo - andado) / trechos[i] : 0
    const [x, y] = pontos[i]
    const [u, v] = pontos[(i + 1) % pontos.length]
    saida.push([entre(x, u, t), entre(y, v, t)])
  }
  return saida
}

/** Cada ponto vira a média dos vizinhos no caminho. `livre` diz quanto ele pode ceder. */
function alisar(pontos: Ponto[], tensao: number, livre: (p: Ponto) => number): Ponto[] {
  const n = pontos.length
  const alcance = Math.min(Math.ceil(tensao * 3), Math.floor(n / 2) - 1)
  const pesos = Array.from({ length: alcance + 1 }, (_, i) =>
    Math.exp((-i * i) / (2 * tensao ** 2)),
  )
  const soma = pesos.reduce((a, p, i) => a + (i ? 2 * p : p), 0)
  return pontos.map((p, i) => {
    let x = p[0] * pesos[0]
    let y = p[1] * pesos[0]
    for (let k = 1; k <= alcance; k++) {
      const a = pontos[(i + k) % n]
      const b = pontos[(i - k + n) % n]
      x += (a[0] + b[0]) * pesos[k]
      y += (a[1] + b[1]) * pesos[k]
    }
    const t = livre(p)
    return [entre(p[0], x / soma, t), entre(p[1], y / soma, t)]
  })
}

/** Nas retas, bastam as pontas. */
const enxugar = (pontos: Ponto[]) =>
  pontos.filter(([x, y], i) => {
    const [a, b] = pontos.at(i - 1)!
    const [c, d] = pontos[(i + 1) % pontos.length]
    return Math.abs((x - a) * (d - y) - (y - b) * (c - x)) > 1e-4
  })

/** Devolve o `d` de um <path>: percorre uma grade de 2 px e liga os cruzamentos. */
export function contornar({ curva, corpos, visgos, ponta, fundo, naTela, memoria }: Contorno) {
  const lista = preparar(corpos, visgos, ponta, curva)
  if (!lista.length) return ''
  // a origem anda aos saltos, para as linhas guardadas continuarem valendo
  const x0 = Math.floor((Math.min(...lista.map((c) => c.x0)) - 10) / 64) * 64
  const x1 = 22
  const y0 = Math.floor((Math.min(...lista.map((c) => c.y0)) - 14) / CELULA) * CELULA
  const y1 = Math.min(fundo, Math.max(...lista.map((c) => c.y1)) + 14)
  const nx = Math.ceil((x1 - x0) / CELULA) + 1
  const ny = Math.ceil((y1 - y0) / CELULA) + 1
  if (nx < 2 || ny < 2) return ''

  const chaves = new Map(lista.map((c) => [c, JSON.stringify(c)]))
  const campo = new Float64Array(nx * ny)
  for (let j = 0; j < ny; j++) {
    const y = y0 + j * CELULA
    const perto = lista.filter((c) => y > c.y0 - ALCANCE && y < c.y1 + ALCANCE)
    const chave = `${x0} ${perto.map((c) => chaves.get(c)).join()}`
    let guardada = memoria.get(y)
    if (guardada?.chave !== chave) {
      guardada = { chave, linha: calcularLinha(perto, x0, y, nx) }
      memoria.set(y, guardada)
    }
    campo.set(guardada.linha, j * nx)
  }
  // a moldura da grade fica sempre de fora, para todo contorno fechar
  for (let i = 0; i < nx; i++) {
    for (const n of [i, (ny - 1) * nx + i]) campo[n] = Math.max(campo[n], 0.01)
  }
  for (let j = 0; j < ny; j++) {
    for (const n of [j * nx, j * nx + nx - 1]) campo[n] = Math.max(campo[n], 0.01)
  }

  // cada aresta cruzada tem um número: 2n na horizontal, 2n + 1 na vertical
  const seguinte = new Map<number, number>()
  for (let j = 0; j < ny - 1; j++) {
    for (let i = 0; i < nx - 1; i++) {
      const n = j * nx + i
      const caso =
        (campo[n] < 0 ? 1 : 0) |
        (campo[n + 1] < 0 ? 2 : 0) |
        (campo[n + nx + 1] < 0 ? 4 : 0) |
        (campo[n + nx] < 0 ? 8 : 0)
      if (caso === 0 || caso === 15) continue
      const aresta = { C: 2 * n, B: 2 * (n + nx), E: 2 * n + 1, D: 2 * (n + 1) + 1 }
      for (const [de, para] of CRUZAMENTOS[caso]) seguinte.set(aresta[de], aresta[para])
    }
  }

  const ponto = (aresta: number): Ponto => {
    const n = aresta >> 1
    const vertical = aresta & 1
    const va = campo[n]
    const vb = campo[n + (vertical ? nx : 1)]
    const t = va / (va - vb)
    const x = x0 + ((n % nx) + (vertical ? 0 : t)) * CELULA
    const y = y0 + (Math.floor(n / nx) + (vertical ? t : 0)) * CELULA
    return [x, y]
  }
  // o canto da pontinha continua vivo
  const topo = lista[0]
  const livre = ([x, y]: Ponto) =>
    1 - ponta * limitar((14 - Math.hypot(x - topo.x1, y - topo.y0)) / 8)
  let d = ''
  for (const inicio of [...seguinte.keys()]) {
    const pontos: Ponto[] = []
    for (let atual = inicio; seguinte.has(atual);) {
      pontos.push(ponto(atual))
      const proxima = seguinte.get(atual)!
      seguinte.delete(atual)
      atual = proxima
    }
    if (pontos.length < 3) continue
    const borda = enxugar(alisar(reamostrar(pontos), TENSAO[curva], livre))
    d += `M${borda.map(([x, y]) => `${naTela(x).toFixed(2)} ${y.toFixed(2)}`).join('L')}Z`
  }
  return d
}
