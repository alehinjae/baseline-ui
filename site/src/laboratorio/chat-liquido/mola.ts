/** Um valor que persegue o alvo como uma mola. */
export interface Mola {
  x: number
  v: number
  alvo: number
  rigidez: number
  atrito: number
}

export const mola = (x: number, alvo: number, rigidez: number, atrito: number): Mola => ({
  x,
  v: 0,
  alvo,
  rigidez,
  atrito,
})

export function avancar(m: Mola, dt: number) {
  // passos curtos: a mola não explode quando a tela perde um quadro
  for (let resta = dt; resta > 0; resta -= 1 / 240) {
    const passo = Math.min(resta, 1 / 240)
    m.v += (m.rigidez * (m.alvo - m.x) - m.atrito * m.v) * passo
    m.x += m.v * passo
  }
}

export const parada = (m: Mola, folga = 0.05) =>
  Math.abs(m.alvo - m.x) < folga && Math.abs(m.v) < folga * 20

export function pousar(m: Mola) {
  m.x = m.alvo
  m.v = 0
}

/** 1 é o tempo real; o laboratório baixa para ver o movimento devagar. */
export const ritmo = { escala: 1 }

export const menosMovimento = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** Chama `quadro` com os segundos que passaram, até ele devolver false. */
export function animar(quadro: (dt: number) => boolean) {
  let antes = performance.now()
  let id = requestAnimationFrame(function passo(agora) {
    const dt = Math.min(Math.max(agora - antes, 0) / 1000, 1 / 20) * ritmo.escala
    antes = agora
    if (quadro(dt)) id = requestAnimationFrame(passo)
  })
  return () => cancelAnimationFrame(id)
}
