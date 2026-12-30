/** Um valor que persegue o alvo como uma mola. */
export interface Spring {
  x: number
  v: number
  target: number
  stiffness: number
  damping: number
}

export const spring = (x: number, target: number, stiffness: number, damping: number): Spring => ({
  x,
  v: 0,
  target,
  stiffness,
  damping,
})

export function step(s: Spring, dt: number) {
  // passos curtos: a mola não explode quando a tela perde um quadro
  for (let left = dt; left > 0; left -= 1 / 240) {
    const part = Math.min(left, 1 / 240)
    s.v += (s.stiffness * (s.target - s.x) - s.damping * s.v) * part
    s.x += s.v * part
  }
}

export const atRest = (s: Spring, slack = 0.05) =>
  Math.abs(s.target - s.x) < slack && Math.abs(s.v) < slack * 20

export function settle(s: Spring) {
  s.x = s.target
  s.v = 0
}

/** Chama `frame` com os segundos que passaram, até ele devolver false. */
export function animate(frame: (dt: number) => boolean) {
  let before = performance.now()
  let id = requestAnimationFrame(function next(now) {
    const dt = Math.min(Math.max(now - before, 0) / 1000, 1 / 20)
    before = now
    if (frame(dt)) id = requestAnimationFrame(next)
  })
  return () => cancelAnimationFrame(id)
}

export const prefersReducedMotion = () =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
