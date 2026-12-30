// Contorno de vários balões como uma massa só (ADR 0036).
//
// Cada balão é uma caixa de cantos redondos, descrita pela distância de um ponto
// até a borda dela. Unir as distâncias com um arco dá, com a mesma conta, a curva
// no degrau entre duas mensagens, o pescoço quando uma gota chega perto e a fusão
// quando ela encosta. Depois a borda é alisada ao longo do caminho, como faz a
// tensão da água: um degrau pequeno vira uma onda, e não um dente.
//
// Aqui x = 0 é a borda de fora (a da pontinha), e o balão cresce para x < 0. Quem
// desenha espelha para o lado da outra pessoa.

export interface Body {
  x0: number
  x1: number
  y0: number
  y1: number
  radius: number
  /** saliências que se mexem por baixo da superfície (quem está digitando) */
  bubbles?: { x: number; y: number; r: number }[]
  /** o campo de texto: pode passar da borda de fora dos balões */
  field?: boolean
}

/** Quantos px do caminho cada ponto leva em conta ao alisar. */
const TENSION = 4
/** Alcance do líquido. A parte de fora puxa antes, e a união fecha como um zíper. */
const PULL_OUTER = 26
const PULL_INNER = 14
const CELL = 2
const REACH = 40

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v))
const mix = (a: number, b: number, t: number) => a + (b - a) * t

function merge(a: number, b: number, k: number) {
  const u = Math.max(k - a, 0)
  const v = Math.max(k - b, 0)
  return Math.max(k, Math.min(a, b)) - Math.hypot(u, v)
}

interface Ready extends Body {
  /** raios: cima-dentro, cima-fora, baixo-dentro, baixo-fora */
  r: [number, number, number, number]
  kInner: number
  kOuter: number
  xa: number
  xb: number
}

/** Uma sobra só vira canto redondo na medida em que cabem ele e a curva do degrau. */
const corner = (excess: number, radius: number, bend: number) =>
  excess <= 0 ? 0 : Math.min(radius, (excess * radius) / (radius + bend))

function prepare(bodies: Body[], pulls: number[], tip: number): Ready[] {
  const ready = bodies.map((c): Ready => {
    const radius = Math.max(0, Math.min(c.radius, (c.x1 - c.x0) / 2, (c.y1 - c.y0) / 2))
    return { ...c, radius, r: [radius, radius, radius, radius], kInner: 0, kOuter: 0, xa: 0, xb: 1 }
  })
  ready.slice(1).forEach((b, i) => {
    const a = ready[i]
    const gap = b.y0 - a.y1
    // quase toda dentro da outra, a mensagem apagada já não é vizinha
    const contact = (1 - clamp(gap / 6)) * (1 - clamp((-gap - 12) / 18))
    const inner = a.x0 - b.x0
    const outer = b.x1 - a.x1
    const bend = Math.min(a.radius, b.radius)
    a.r[2] = mix(a.radius, corner(-inner, a.radius, bend), contact)
    a.r[3] = mix(a.radius, corner(-outer, a.radius, bend), contact)
    b.r[0] = mix(b.radius, corner(inner, b.radius, bend), contact)
    b.r[1] = mix(b.radius, corner(outer, b.radius, bend), contact)
    const rest = (excess: number) => contact * bend * clamp(Math.abs(excess) / (2 * bend || 1))
    b.kInner = mix(rest(inner), PULL_INNER, pulls[i])
    b.kOuter = mix(rest(outer), PULL_OUTER, pulls[i])
    b.xa = Math.max(a.x0, b.x0)
    b.xb = Math.max(b.xa + 1, Math.min(a.x1, b.x1))
    // o mais estreito entra 1 px no outro, para a emenda não abrir fresta
    if (contact === 1) {
      if (a.x1 - a.x0 <= b.x1 - b.x0) a.y1 = Math.max(a.y1, b.y0 + 1)
      else b.y0 = Math.min(b.y0, a.y1 - 1)
    }
  })
  if (ready[0]) ready[0].r[1] = mix(ready[0].r[1], 0, tip)
  return ready
}

function distance(c: Ready, x: number, y: number) {
  const px = x - (c.x0 + c.x1) / 2
  const py = y - (c.y0 + c.y1) / 2
  const r = c.r[(py > 0 ? 2 : 0) + (px > 0 ? 1 : 0)]
  const qx = Math.abs(px) - (c.x1 - c.x0) / 2 + r
  const qy = Math.abs(py) - (c.y1 - c.y0) / 2 + r
  let d = Math.min(Math.max(qx, qy), 0) + Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) - r
  for (const b of c.bubbles ?? []) d = merge(d, Math.hypot(x - b.x, y - b.y) - b.r, 8)
  return d
}

// Os 16 jeitos de o contorno cruzar uma célula, com o lado de dentro sempre do
// mesmo lado de quem percorre. T, R, B, L: cima, direita, baixo, esquerda.
type Side = 'T' | 'R' | 'B' | 'L'
const CROSSINGS: Record<number, [Side, Side][]> = {
  1: [['L', 'T']],
  2: [['T', 'R']],
  3: [['L', 'R']],
  4: [['R', 'B']],
  5: [
    ['L', 'T'],
    ['R', 'B'],
  ],
  6: [['T', 'B']],
  7: [['L', 'B']],
  8: [['B', 'L']],
  9: [['B', 'T']],
  10: [
    ['T', 'R'],
    ['B', 'L'],
  ],
  11: [['B', 'R']],
  12: [['R', 'L']],
  13: [['R', 'T']],
  14: [['T', 'L']],
}

export type RowCache = Map<number, { key: string; row: Float64Array }>

export interface Outline {
  bodies: Body[]
  /** de 0 a 1, um para cada par de vizinhos: quanto o líquido puxa agora */
  pulls: number[]
  /** de 0 a 1: quanto a pontinha já saiu (ela pede o canto reto) */
  tip: number
  /** nada é desenhado abaixo daqui */
  floor: number
  /** leva x para a tela */
  toScreen: (x: number) => number
  /** linhas já calculadas: num grupo longo, só as últimas mensagens se mexem */
  cache: RowCache
}

function computeRow(near: Ready[], x0: number, y: number, nx: number) {
  const row = new Float64Array(nx)
  for (let i = 0; i < nx; i++) {
    const x = x0 + i * CELL
    let d = 1e3
    for (const c of near) {
      const k = mix(c.kInner, c.kOuter, clamp((x - c.xa) / (c.xb - c.xa)))
      // a borda de fora dos balões é reta: o líquido não incha para lá
      if (c.field) d = Math.max(d, x)
      d = merge(d, distance(c, x, y), k)
    }
    if (!near.at(-1)?.field) d = Math.max(d, x)
    row[i] = d === 0 ? 1e-6 : d
  }
  return row
}

type Point = [number, number]

/** Redistribui os pontos do contorno fechado, a cerca de 1 px um do outro. */
function resample(points: Point[]): Point[] {
  const lengths = points.map(([x, y], i) => {
    const [u, v] = points[(i + 1) % points.length]
    return Math.hypot(u - x, v - y)
  })
  const total = lengths.reduce((a, b) => a + b, 0)
  const n = Math.max(8, Math.round(total))
  const out: Point[] = []
  let i = 0
  let walked = 0
  for (let k = 0; k < n; k++) {
    const goal = (k * total) / n
    while (i < points.length - 1 && walked + lengths[i] < goal) walked += lengths[i++]
    const t = lengths[i] ? (goal - walked) / lengths[i] : 0
    const [x, y] = points[i]
    const [u, v] = points[(i + 1) % points.length]
    out.push([mix(x, u, t), mix(y, v, t)])
  }
  return out
}

/** Cada ponto vira a média dos vizinhos no caminho. `freedom` diz quanto ele pode ceder. */
function smooth(points: Point[], freedom: (p: Point) => number): Point[] {
  const n = points.length
  const reach = Math.min(TENSION * 3, Math.floor(n / 2) - 1)
  const weights = Array.from({ length: reach + 1 }, (_, i) =>
    Math.exp((-i * i) / (2 * TENSION ** 2)),
  )
  const sum = weights.reduce((a, w, i) => a + (i ? 2 * w : w), 0)
  return points.map((p, i) => {
    let x = p[0] * weights[0]
    let y = p[1] * weights[0]
    for (let k = 1; k <= reach; k++) {
      const a = points[(i + k) % n]
      const b = points[(i - k + n) % n]
      x += (a[0] + b[0]) * weights[k]
      y += (a[1] + b[1]) * weights[k]
    }
    const t = freedom(p)
    return [mix(p[0], x / sum, t), mix(p[1], y / sum, t)]
  })
}

/** Nas retas, bastam as pontas. */
const trim = (points: Point[]) =>
  points.filter(([x, y], i) => {
    const [a, b] = points.at(i - 1)!
    const [c, d] = points[(i + 1) % points.length]
    return Math.abs((x - a) * (d - y) - (y - b) * (c - x)) > 1e-4
  })

/** Devolve o `d` de um <path>: percorre uma grade de 2 px e liga os cruzamentos. */
export function outline({ bodies, pulls, tip, floor, toScreen, cache }: Outline) {
  const list = prepare(bodies, pulls, tip)
  if (!list.length) return ''
  // a origem anda aos saltos, para as linhas guardadas continuarem valendo
  const x0 = Math.floor((Math.min(...list.map((c) => c.x0)) - 10) / 64) * 64
  const x1 = 22
  const y0 = Math.floor((Math.min(...list.map((c) => c.y0)) - 14) / CELL) * CELL
  const y1 = Math.min(floor, Math.max(...list.map((c) => c.y1)) + 14)
  const nx = Math.ceil((x1 - x0) / CELL) + 1
  const ny = Math.ceil((y1 - y0) / CELL) + 1
  if (nx < 2 || ny < 2) return ''

  const keys = new Map(list.map((c) => [c, JSON.stringify(c)]))
  const grid = new Float64Array(nx * ny)
  for (let j = 0; j < ny; j++) {
    const y = y0 + j * CELL
    const near = list.filter((c) => y > c.y0 - REACH && y < c.y1 + REACH)
    const key = `${x0} ${near.map((c) => keys.get(c)).join()}`
    let kept = cache.get(y)
    if (kept?.key !== key) {
      kept = { key, row: computeRow(near, x0, y, nx) }
      cache.set(y, kept)
    }
    grid.set(kept.row, j * nx)
  }
  // a moldura da grade fica sempre de fora, para todo contorno fechar
  for (let i = 0; i < nx; i++)
    for (const n of [i, (ny - 1) * nx + i]) grid[n] = Math.max(grid[n], 0.01)
  for (let j = 0; j < ny; j++)
    for (const n of [j * nx, j * nx + nx - 1]) grid[n] = Math.max(grid[n], 0.01)

  // cada aresta cruzada tem um número: 2n na horizontal, 2n + 1 na vertical
  const following = new Map<number, number>()
  for (let j = 0; j < ny - 1; j++) {
    for (let i = 0; i < nx - 1; i++) {
      const n = j * nx + i
      const shape =
        (grid[n] < 0 ? 1 : 0) |
        (grid[n + 1] < 0 ? 2 : 0) |
        (grid[n + nx + 1] < 0 ? 4 : 0) |
        (grid[n + nx] < 0 ? 8 : 0)
      if (shape === 0 || shape === 15) continue
      const edge = { T: 2 * n, B: 2 * (n + nx), L: 2 * n + 1, R: 2 * (n + 1) + 1 }
      for (const [from, to] of CROSSINGS[shape]) following.set(edge[from], edge[to])
    }
  }

  const pointAt = (edge: number): Point => {
    const n = edge >> 1
    const vertical = edge & 1
    const va = grid[n]
    const vb = grid[n + (vertical ? nx : 1)]
    const t = va / (va - vb)
    const x = x0 + ((n % nx) + (vertical ? 0 : t)) * CELL
    const y = y0 + (Math.floor(n / nx) + (vertical ? t : 0)) * CELL
    return [x, y]
  }
  // o canto da pontinha continua vivo
  const first = list[0]
  const freedom = ([x, y]: Point) =>
    1 - tip * clamp((14 - Math.hypot(x - first.x1, y - first.y0)) / 8)
  let d = ''
  for (const start of [...following.keys()]) {
    const points: Point[] = []
    for (let edge = start; following.has(edge);) {
      points.push(pointAt(edge))
      const next = following.get(edge)!
      following.delete(edge)
      edge = next
    }
    if (points.length < 3) continue
    const border = trim(smooth(resample(points), freedom))
    d += `M${border.map(([x, y]) => `${toScreen(x).toFixed(2)} ${y.toFixed(2)}`).join('L')}Z`
  }
  return d
}
