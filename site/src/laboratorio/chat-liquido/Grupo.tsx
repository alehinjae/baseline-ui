import { useCallback, useEffect, useLayoutEffect, useRef, type RefObject } from 'react'
import { contornar, type Corpo, type Curva, type Memoria } from './liquido'
import { animar, avancar, menosMovimento, mola, parada, pousar, type Mola } from './mola'

export interface Mensagem {
  id: number
  de: 'eu' | 'ela'
  texto: string
  /** a chave do texto no catálogo, quando a mensagem é de exemplo; o que a pessoa digita não tem */
  chave?: string
  /** campo: gota que sai do campo de texto; broto: nasce no lugar */
  origem?: 'campo' | 'broto'
  digitando?: boolean
  saindo?: boolean
}

interface Balao {
  larg: number
  alt: number
  topo: number
  /** distância até o lugar final */
  x: Mola
  y: Mola
  w: Mola
  h: Mola
  r: Mola
  texto: Mola
  /** quanto o líquido puxa entre este balão e o de cima */
  visgo: number
  fase: 'gota' | 'assentado' | 'saindo'
  tempo: number
  /** de 1 a 0: quanto a gota ainda está presa ao campo */
  noCampo: number
  digitando: boolean
}

const GOTA = 37
const PONTA = 6
const limitar = (v: number) => Math.min(1, Math.max(0, v))
const molasDe = (b: Balao) => [b.x, b.y, b.w, b.h, b.r, b.texto]

interface Props {
  lado: 'eu' | 'ela'
  nome: string
  mensagens: Mensagem[]
  raio: number
  curva?: Curva
  /** de onde a gota sai */
  campo?: RefObject<HTMLElement | null>
  aoSair?: (id: number) => void
  antesDeMedir?: () => void
}

/** Mensagens seguidas da mesma pessoa, desenhadas como uma massa só. */
export function Grupo({
  lado,
  nome,
  mensagens,
  raio,
  curva = 'continua',
  campo,
  aoSair,
  antesDeMedir,
}: Props) {
  const raiz = useRef<HTMLDivElement>(null)
  const falas = useRef<HTMLDivElement>(null)
  const massa = useRef<SVGPathElement>(null)
  const pontinha = useRef<SVGPathElement>(null)
  const baloes = useRef(new Map<number, Balao>())
  const parar = useRef<(() => void) | null>(null)
  const relogio = useRef(0)
  const vaoDoCampo = useRef(0)
  const memoria = useRef<Memoria>(new Map())

  const desenhar = useCallback(
    (emMovimento: boolean) => {
      const caixa = raiz.current
      const camada = falas.current
      if (!caixa || !camada) return
      const lista = [...baloes.current.values()]
      const largura = caixa.clientWidth
      const naTela = (x: number) => (lado === 'eu' ? largura + x : -x)

      const corpos = lista.map((b): Corpo => {
        const w = Math.max(b.w.x, 0)
        const h = Math.max(b.h.x, 0)
        const y = b.topo + b.y.x
        const corpo: Corpo = { x0: b.x.x - w, x1: b.x.x, y0: y, y1: y + h, raio: b.r.x }
        if (b.digitando && emMovimento && b.fase === 'assentado') {
          const cheio = limitar(w / b.larg)
          corpo.bolhas = [0, 1, 2].map((i) => ({
            x: b.x.x - w / 2 + (i - 1) * 14 * cheio,
            y: y + h / 2 - 10 * cheio * Math.max(0, Math.sin(relogio.current * 5 + i * 0.9)),
            r: Math.min(h / 2, 11),
          }))
        }
        return corpo
      })
      const visgos = lista.slice(1).map((b) => b.visgo)

      // enquanto a gota não se solta, o campo de texto faz parte da massa
      let fundo = Infinity
      const gota = lista.at(-1)
      if (gota?.noCampo && campo?.current) {
        const c = campo.current.getBoundingClientRect()
        const g = caixa.getBoundingClientRect()
        const topo = c.top - g.top
        vaoDoCampo.current = topo - corpos[corpos.length - 1].y1
        fundo = topo + c.height / 2
        corpos.push({
          x0: c.left - g.right,
          x1: c.right - g.right,
          y0: topo,
          y1: topo + c.height,
          raio: c.height / 2,
          campo: true,
        })
        visgos.push(gota.noCampo)
      }

      const primeiro = lista[0]
      const ponta =
        primeiro && primeiro.fase === 'assentado'
          ? limitar((primeiro.w.x - GOTA * 0.8) / (GOTA * 0.4)) *
            limitar(primeiro.tempo / 0.12) *
            limitar(1 + primeiro.x.x / 6)
          : 0
      const d = contornar({ curva, corpos, visgos, ponta, fundo, naTela, memoria: memoria.current })
      if (!emMovimento) memoria.current.clear()
      massa.current?.setAttribute('d', d)
      const t = PONTA * ponta
      const topo = corpos[0]?.y0 ?? 0
      const fora = corpos[0]?.x1 ?? 0
      pontinha.current?.setAttribute(
        'd',
        t > 0.1
          ? `M${naTela(fora - 4)} ${topo}L${naTela(fora + t)} ${topo}L${naTela(fora)} ${topo + t}L${naTela(fora - 4)} ${topo + t}Z`
          : '',
      )

      // o texto só aparece onde já há líquido
      camada.style.clipPath = emMovimento && d ? `path('${d}')` : ''
      lista.forEach((b, i) => {
        const el = camada.children[i] as HTMLElement | undefined
        if (!el) return
        el.style.transform = b.y.x ? `translateY(${b.y.x}px)` : ''
        // apagada, some antes de passar por cima da vizinha
        const some = b.fase === 'saindo' ? 1 - b.tempo / 0.1 : 1
        el.style.setProperty('--fala', String(limitar(Math.min(b.texto.x, some))))
      })
    },
    [campo, curva, lado],
  )

  const quadro = useCallback(
    (dt: number) => {
      relogio.current += dt
      const pares = [...baloes.current]
      const saidos: number[] = []
      let viva = false
      pares.forEach(([id, b], i) => {
        const cima = pares[i - 1]?.[1]
        b.tempo += dt
        molasDe(b).forEach((m) => avancar(m, dt))
        const vao = cima ? b.topo + b.y.x - (cima.topo + cima.y.x + cima.h.x) : 0
        b.visgo = cima ? Math.max(limitar(vao / 3), b.visgo * Math.exp(-dt / 0.11)) : 0

        // longe do campo o fio se rompe, e o campo volta a ficar liso
        if (i < pares.length - 1) b.noCampo = 0
        if (b.noCampo && (b.noCampo < 1 || vaoDoCampo.current > 14)) {
          b.noCampo *= Math.exp(-dt / 0.05)
          if (b.noCampo < 0.03) b.noCampo = 0
        }
        if (b.fase === 'gota' && (cima ? vao < 4 : b.noCampo < 0.5)) {
          b.fase = 'assentado'
          b.tempo = 0
          b.w.alvo = b.larg
          b.h.alvo = b.alt
          b.r.alvo = raio
          b.texto.alvo = 1
          b.x.alvo = 0
          // a batida sobe pelo grupo, cada vez mais fraca
          for (let j = i - 1, forca = 70; j >= 0 && forca > 8; j--, forca /= 2)
            pares[j][1].y.v -= forca
        }
        if (b.fase === 'saindo' && b.tempo > 0.12) {
          if (cima) b.y.alvo = cima.topo + cima.alt - GOTA - b.topo
          else b.w.alvo = b.h.alvo = b.r.alvo = 0
          if (b.tempo > 0.2 && parada(b.y, 3) && parada(b.w, 3)) saidos.push(id)
        }
        if (b.digitando || b.fase !== 'assentado' || b.visgo > 0.02 || b.noCampo) viva = true
        else if (!molasDe(b).every((m) => parada(m))) viva = true
      })
      if (!viva) {
        for (const [, b] of pares) {
          molasDe(b).forEach(pousar)
          b.visgo = 0
        }
        parar.current = null
      }
      desenhar(viva)
      saidos.forEach((id) => aoSair?.(id))
      return viva && !saidos.length
    },
    [aoSair, desenhar, raio],
  )

  const medir = useCallback(
    (semMovimento: boolean) => {
      const camada = falas.current
      if (!camada) return
      const quieto = semMovimento || menosMovimento()
      antesDeMedir?.()
      const origemDaGota = campo?.current?.getBoundingClientRect()
      const novos = new Map<number, Balao>()
      mensagens.forEach((m, i) => {
        const el = camada.children[i] as HTMLElement
        const [larg, alt, topo] = [el.offsetWidth, el.offsetHeight, el.offsetTop]
        const r = m.digitando ? GOTA / 2 : raio
        const antigo = baloes.current.get(m.id)
        const doCampo = m.origem === 'campo' && !!origemDaGota
        const inicio = doCampo ? GOTA : 6
        const nasce = !!m.origem
        const b: Balao = antigo ?? {
          larg,
          alt,
          topo,
          // nasce um pouco para dentro, onde o topo do campo é reto
          x: mola(doCampo ? -12 : 0, doCampo ? -12 : 0, 420, 36),
          y: mola(0, 0, 260, 21),
          w: mola(nasce ? inicio : larg, doCampo ? GOTA : larg, 230, 20),
          h: mola(nasce ? inicio : alt, doCampo ? GOTA : alt, 260, 32),
          r: mola(nasce ? inicio / 2 : r, doCampo ? GOTA / 2 : r, 230, 28),
          texto: mola(nasce ? 0 : 1, doCampo ? 0 : 1, 320, 36),
          visgo: nasce ? 1 : 0,
          fase: doCampo ? 'gota' : 'assentado',
          tempo: nasce ? 0 : 1,
          noCampo: doCampo ? 1 : 0,
          digitando: !!m.digitando,
        }
        if (!antigo && doCampo) {
          const g = camada.getBoundingClientRect()
          b.y.x = origemDaGota.top - g.top + (origemDaGota.height - GOTA) / 2 - topo
        }
        if (antigo && b.fase === 'assentado') {
          if (b.digitando && !m.digitando) b.texto = mola(0, 1, 320, 36)
          b.w.alvo = larg
          b.h.alvo = alt
          b.r.alvo = r
        }
        Object.assign(b, { larg, alt, topo, digitando: !!m.digitando })
        if (m.saindo && b.fase !== 'saindo') {
          b.fase = 'saindo'
          b.tempo = 0
          b.w.alvo = Math.min(GOTA, larg)
          b.h.alvo = GOTA
          b.r.alvo = GOTA / 2
          b.texto.alvo = 0
        }
        if (quieto && b.fase === 'saindo') queueMicrotask(() => aoSair?.(m.id))
        else if (quieto) {
          b.x.alvo = b.y.alvo = 0
          b.w.alvo = larg
          b.h.alvo = alt
          b.r.alvo = r
          b.texto.alvo = 1
          molasDe(b).forEach(pousar)
          Object.assign(b, { fase: 'assentado', visgo: 0, noCampo: 0, tempo: 1 })
        }
        novos.set(m.id, b)
      })
      baloes.current = novos
      desenhar(!quieto)
      parar.current?.()
      parar.current = quieto ? null : animar(quadro)
    },
    [antesDeMedir, aoSair, campo, desenhar, mensagens, quadro, raio],
  )

  const montado = useRef(false)
  useLayoutEffect(() => {
    medir(!montado.current && !mensagens.some((m) => m.origem))
    montado.current = true
  }, [medir, mensagens])

  // a largura mudou: o texto pode quebrar em outro lugar
  useEffect(() => {
    const caixa = raiz.current
    if (!caixa) return
    let antes = caixa.clientWidth
    const olheiro = new ResizeObserver(() => {
      if (caixa.clientWidth === antes) return
      antes = caixa.clientWidth
      medir(true)
    })
    olheiro.observe(caixa)
    return () => olheiro.disconnect()
  }, [medir])

  useEffect(() => () => parar.current?.(), [])

  return (
    <div className="grupo" data-lado={lado} role="group" aria-label={nome} ref={raiz}>
      <svg className="massa" aria-hidden="true">
        <path ref={massa} />
        <path ref={pontinha} />
      </svg>
      <div className="falas" ref={falas}>
        {mensagens.map((m) =>
          m.digitando ? (
            <div className="fala" key={m.id} aria-hidden="true">
              <span className="pontos">
                <i />
                <i />
                <i />
              </span>
            </div>
          ) : (
            <p className="fala" key={m.id}>
              <span data-texto={m.chave}>{m.texto}</span>
            </p>
          ),
        )}
      </div>
    </div>
  )
}
