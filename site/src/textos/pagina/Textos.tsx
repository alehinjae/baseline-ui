import { Badge, Button, Text, ToggleGroup } from 'baseline-ui'
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { usarTextos } from '../cliente'
import {
  idiomas,
  ondes,
  tipos,
  type Catalogo,
  type EntradaParaLer,
  type Idioma,
  type Tipo,
} from '../index'

type Porta = 'paginas' | 'palavras' | 'tipos'
type Leitura = 'pt' | 'en' | 'os-dois'
interface Pagina {
  endereco: string
  nome: string
}
/** onde cada chave apareceu: página → quantas vezes */
type Usos = Map<string, Map<string, number>>
/** os textos da própria página (área textos) e o idioma dela */
interface Interface {
  t: ReturnType<typeof usarTextos>['t']
  m: ReturnType<typeof usarTextos>['m']
  /** um número no idioma da página */
  n: (valor: number) => string
  /** "1 vez", "3 vezes" */
  vezes: (valor: number) => string
}

const PALAVRAS_DE_UMA_PALAVRA = 4
const contarPalavras = (texto: string) => texto.trim().split(/\s+/).length
const normalizar = (texto: string) => texto.trim().toLocaleLowerCase('pt-BR')

/** Lê as páginas de verdade e conta onde cada texto marcado aparece. */
function useUsos(paginas: Pagina[]) {
  const [usos, setUsos] = useState<Usos>(new Map())
  const [lidas, setLidas] = useState(0)
  useEffect(() => {
    let parar = false
    const contagem: Usos = new Map()
    const fila = [...paginas]
    const leitor = new DOMParser()
    async function ler() {
      for (let pagina = fila.shift(); pagina && !parar; pagina = fila.shift()) {
        try {
          const html = await (await fetch(pagina.endereco)).text()
          const doc = leitor.parseFromString(html, 'text/html')
          for (const el of doc.querySelectorAll<HTMLElement>('[data-texto], [data-texto-oculto]')) {
            const chaves = `${el.dataset.texto ?? ''} ${el.dataset.textoOculto ?? ''}`
            for (const chave of chaves.split(' ').filter(Boolean)) {
              const onde = contagem.get(chave) ?? new Map<string, number>()
              onde.set(pagina.endereco, (onde.get(pagina.endereco) ?? 0) + 1)
              contagem.set(chave, onde)
            }
          }
        } catch {
          // uma página que não abriu fica de fora da contagem
        }
        if (!parar) setLidas((n) => n + 1)
      }
    }
    void Promise.all(Array.from({ length: 6 }, ler)).then(() => !parar && setUsos(contagem))
    return () => {
      parar = true
    }
  }, [paginas])
  return { usos, lidas, pronto: lidas >= paginas.length }
}

function Leitura({ e, leitura }: { e: EntradaParaLer; leitura: Leitura }) {
  return (
    <>
      {leitura !== 'en' && (
        <span className="textos-pt" lang="pt-BR">
          {e.pt}
        </span>
      )}
      {leitura !== 'pt' && (
        <span className="textos-en" lang="en" data-so={leitura === 'en' || undefined}>
          {e.en}
        </span>
      )}
    </>
  )
}

function Onde({
  chave,
  usos,
  paginas,
  ui: { t, m, n, vezes },
}: {
  chave: string
  usos: Usos
  paginas: Pagina[]
  ui: Interface
}) {
  const onde = usos.get(chave)
  if (!onde) return <span {...m('textos.em-nenhuma')}>{t('textos.em-nenhuma')}</span>
  const quantas = [...onde.values()].reduce((a, b) => a + b, 0)
  const em = onde.size === paginas.length ? 'textos.em-todas' : 'textos.em-algumas'
  return (
    <>
      <span {...m(quantas === 1 ? 'textos.vezes.uma' : 'textos.vezes.varias')}>
        {vezes(quantas)}
      </span>
      {', '}
      <span {...m(em)}>{t(em, { n: n(onde.size), total: n(paginas.length) })}</span>
    </>
  )
}

function Roteiro({
  catalogo,
  leitura,
  usos,
  paginas,
  pronto,
  ui,
}: {
  catalogo: Catalogo
  leitura: Leitura
  usos: Usos
  paginas: Pagina[]
  pronto: boolean
  ui: Interface
}) {
  const { t, m, n } = ui
  const [areaId, setAreaId] = useState(catalogo[0].id)
  const area = catalogo.find((a) => a.id === areaId) ?? catalogo[0]
  return (
    <div className="textos-porta">
      <div className="textos-escolha">
        <Text as="span" variant="muted-sm" id="textos-area" {...m('textos.area')}>
          {t('textos.area')}
        </Text>
        {/* os nomes das áreas são conteúdo do catálogo, mostrado aqui */}
        <ToggleGroup.Root
          aria-labelledby="textos-area"
          value={[areaId]}
          onValueChange={([v]) => v && setAreaId(v)}
          data-dado
        >
          {catalogo.map((a) => (
            <ToggleGroup.Item key={a.id} value={a.id}>
              {a.nome}
            </ToggleGroup.Item>
          ))}
        </ToggleGroup.Root>
      </div>
      <Text variant="muted-sm" as="p" data-dado>
        {area.grupo} · {area.descricao}
      </Text>
      <ol
        className="textos-roteiro"
        aria-label={t('textos.roteiro-rotulo', { area: area.nome })}
        data-dado
      >
        {area.entradas.map((e) => (
          <li key={e.chave}>
            <span className="textos-margem">{tipos[e.tipo]}</span>
            <div className="textos-corpo" data-tipo={e.tipo}>
              <Leitura e={e} leitura={leitura} />
              <p className="textos-meta">
                {[
                  (e.tipo === 'paragrafo' || e.tipo === 'descricao') && (
                    <span key="palavras" {...m('textos.palavras')}>
                      {t('textos.palavras', { n: n(contarPalavras(e.pt)) })}
                    </span>
                  ),
                  e.cenario && (
                    <span key="quando" {...m('textos.quando')}>
                      {t('textos.quando', { cenario: e.cenario })}
                    </span>
                  ),
                  e.onde && ondes[e.onde],
                  pronto && (
                    <Onde key="onde" chave={e.chave} usos={usos} paginas={paginas} ui={ui} />
                  ),
                ]
                  .filter(Boolean)
                  .flatMap((parte, i) => (i ? [' · ', parte] : [parte]))}
              </p>
              {e.nota && (
                <p className="textos-meta">
                  {e.nota.includes('velho') ? <Badge variant="orange">{e.nota}</Badge> : e.nota}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

/** Uma palavra no meio, os sentidos dela e, do sentido aberto, as páginas onde aparece. */
function Mapa({
  palavra,
  entradas,
  usos,
  paginas,
  nomeDaArea,
  ui: { t, m, n, vezes: quantasVezes },
}: {
  palavra: string
  entradas: EntradaParaLer[]
  usos: Usos
  paginas: Pagina[]
  nomeDaArea: (id: string) => string
  ui: Interface
}) {
  const [aberto, setAberto] = useState(0)
  const caixa = useRef<HTMLDivElement>(null)
  const [linhas, setLinhas] = useState<string[]>([])
  const sentido = entradas[Math.min(aberto, entradas.length - 1)]
  const onde = usos.get(sentido.chave)
  const nomeDaPagina = (endereco: string) =>
    paginas.find((p) => p.endereco === endereco)?.nome ?? endereco
  const lugares = !onde
    ? []
    : onde.size === paginas.length
      ? [t('textos.todas-as-paginas', { n: n(paginas.length) })]
      : [...onde.keys()].map(nomeDaPagina)
  const todas = !!onde && onde.size === paginas.length
  const vezes = (chave: string) => [...(usos.get(chave)?.values() ?? [])].reduce((a, b) => a + b, 0)
  const total = entradas.reduce((soma, e) => soma + vezes(e.chave), 0)

  // as curvas ligam o que o layout já posicionou; num celular, a lista recua em vez disso
  useLayoutEffect(() => {
    const el = caixa.current
    if (!el) return
    const desenhar = () => {
      const base = el.getBoundingClientRect()
      const ponto = (no: Element, lado: 'esq' | 'dir') => {
        const r = no.getBoundingClientRect()
        return [
          lado === 'dir' ? r.right - base.left : r.left - base.left,
          r.top + r.height / 2 - base.top,
        ]
      }
      const curva = ([x1, y1]: number[], [x2, y2]: number[]) => {
        const meio = (x1 + x2) / 2
        return `M${x1} ${y1}C${meio} ${y1} ${meio} ${y2} ${x2} ${y2}`
      }
      const centro = el.querySelector('.mapa-centro')
      const ramos = [...el.querySelectorAll('.mapa-ramo')]
      const folhas = [...el.querySelectorAll('.mapa-folha')]
      const aberto = el.querySelector('.mapa-ramo[aria-pressed="true"]')
      if (!centro) return
      setLinhas([
        ...ramos.map((r) => curva(ponto(centro, 'dir'), ponto(r, 'esq'))),
        ...(aberto ? folhas.map((f) => curva(ponto(aberto, 'dir'), ponto(f, 'esq'))) : []),
      ])
    }
    desenhar()
    const observar = new ResizeObserver(desenhar)
    observar.observe(el)
    return () => observar.disconnect()
  }, [aberto, palavra, lugares.length])

  return (
    <div className="mapa" ref={caixa} data-dado>
      <svg className="mapa-linhas" aria-hidden="true">
        {linhas.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </svg>
      <div className="mapa-centro">
        <strong>{palavra}</strong>
        <span {...m(total === 1 ? 'textos.vezes.uma' : 'textos.vezes.varias')}>
          {quantasVezes(total)}
        </span>
      </div>
      <ul className="mapa-ramos" aria-label={t('textos.sentidos-rotulo')}>
        {entradas.map((e, i) => (
          <li key={e.chave}>
            <button
              type="button"
              className="mapa-ramo"
              aria-pressed={i === aberto}
              onClick={() => setAberto(i)}
            >
              <span>
                {nomeDaArea(e.area)} · {tipos[e.tipo]}
              </span>
              <span lang="en" {...m('textos.em-ingles')}>
                {t('textos.em-ingles', { texto: e.en })}
              </span>
              <span className="mapa-conta">{vezes(e.chave)}</span>
            </button>
          </li>
        ))}
      </ul>
      <ul
        className="mapa-folhas"
        aria-label={t('textos.onde-rotulo', { area: nomeDaArea(sentido.area) })}
      >
        {lugares.length === 0 && (
          <li className="mapa-folha" {...m('textos.nenhuma-pagina')}>
            {t('textos.nenhuma-pagina')}
          </li>
        )}
        {lugares.slice(0, 8).map((l) => (
          <li className="mapa-folha" key={l} {...(todas ? m('textos.todas-as-paginas') : {})}>
            {l}
          </li>
        ))}
        {lugares.length > 8 && (
          <li className="mapa-folha" {...m('textos.e-mais')}>
            {t('textos.e-mais', { n: n(lugares.length - 8) })}
          </li>
        )}
      </ul>
    </div>
  )
}

function Glossario({
  catalogo,
  usos,
  paginas,
  pronto,
  ui,
}: {
  catalogo: Catalogo
  usos: Usos
  paginas: Pagina[]
  pronto: boolean
  ui: Interface
}) {
  const { t, m, n } = ui
  // nomes próprios não são escolha de escrita: ficam fora do glossário
  const grupos = useMemo(() => {
    const porTexto = new Map<string, EntradaParaLer[]>()
    for (const e of catalogo.flatMap((a) => a.entradas)) {
      if (e.tipo === 'nome' || contarPalavras(e.pt) > PALAVRAS_DE_UMA_PALAVRA) continue
      const chave = normalizar(e.pt)
      porTexto.set(chave, [...(porTexto.get(chave) ?? []), e])
    }
    return [...porTexto.values()].sort((a, b) => a[0].pt.localeCompare(b[0].pt, 'pt-BR'))
  }, [catalogo])
  const [escolhida, setEscolhida] = useState<string>()
  const nomeDaArea = (id: string) => catalogo.find((a) => a.id === id)?.nome ?? id
  const vezes = (es: EntradaParaLer[]) =>
    es.reduce(
      (soma, e) => soma + [...(usos.get(e.chave)?.values() ?? [])].reduce((a, b) => a + b, 0),
      0,
    )
  const aberta = grupos.find((g) => g[0].pt === escolhida)

  return (
    <div className="textos-porta">
      <Text variant="muted-sm" as="p" {...m('textos.glossario')}>
        {t('textos.glossario', { n: n(PALAVRAS_DE_UMA_PALAVRA) })}
      </Text>
      <ul className="glossario" data-dado>
        {grupos.map((g) => (
          <li key={g[0].chave}>
            <button
              type="button"
              aria-pressed={g[0].pt === escolhida}
              onClick={() => setEscolhida(g[0].pt === escolhida ? undefined : g[0].pt)}
            >
              <span className="glossario-palavra">{g[0].pt}</span>
              <span className="glossario-conta">
                {g.length > 1 && (
                  <>
                    <span {...m('textos.sentidos')}>
                      {t('textos.sentidos', { n: n(g.length) })}
                    </span>
                    {' · '}
                  </>
                )}
                {pronto ? (
                  <span {...m(vezes(g) === 1 ? 'textos.vezes.uma' : 'textos.vezes.varias')}>
                    {ui.vezes(vezes(g))}
                  </span>
                ) : (
                  <span {...m('textos.contando')}>{t('textos.contando')}</span>
                )}
              </span>
            </button>
          </li>
        ))}
      </ul>
      {aberta && (
        <Mapa
          key={aberta[0].pt}
          palavra={aberta[0].pt}
          entradas={aberta}
          usos={usos}
          paginas={paginas}
          nomeDaArea={nomeDaArea}
          ui={ui}
        />
      )}
    </div>
  )
}

function PorTipo({
  catalogo,
  leitura,
  ui: { t, m, n },
}: {
  catalogo: Catalogo
  leitura: Leitura
  ui: Interface
}) {
  const todas = catalogo.flatMap((a) => a.entradas.map((e) => ({ ...e, nomeDaArea: a.nome })))
  const presentes = (Object.keys(tipos) as Tipo[]).filter((t) => todas.some((e) => e.tipo === t))
  const [tipo, setTipo] = useState<Tipo>(presentes[0])
  const desse = todas.filter((e) => e.tipo === tipo)
  return (
    <div className="textos-porta">
      <div className="textos-escolha">
        <Text as="span" variant="muted-sm" id="textos-tipo" {...m('textos.tipo')}>
          {t('textos.tipo')}
        </Text>
        {/* os nomes dos tipos são do catálogo (tipos.ts), mostrados aqui */}
        <ToggleGroup.Root
          aria-labelledby="textos-tipo"
          value={[tipo]}
          onValueChange={([v]) => v && setTipo(v as Tipo)}
          data-dado
        >
          {presentes.map((p) => (
            <ToggleGroup.Item key={p} value={p}>
              {tipos[p]} ({n(todas.filter((e) => e.tipo === p).length)})
            </ToggleGroup.Item>
          ))}
        </ToggleGroup.Root>
      </div>
      <ol
        className="textos-roteiro"
        aria-label={t('textos.tipo-rotulo', { tipo: tipos[tipo] })}
        data-dado
      >
        {desse.map((e) => (
          <li key={e.chave}>
            <span className="textos-margem">{e.nomeDaArea}</span>
            <div className="textos-corpo" data-tipo={e.tipo}>
              <Leitura e={e} leitura={leitura} />
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default function Textos({
  catalogo,
  paginas,
  idioma,
  textos,
}: {
  catalogo: Catalogo
  paginas: Pagina[]
  idioma: Idioma
  textos: Record<string, string>
}) {
  const { t, m } = usarTextos(textos)
  const numero = new Intl.NumberFormat(idiomas[idioma].html)
  const n = (valor: number) => numero.format(valor)
  const ui: Interface = {
    t,
    m,
    n,
    vezes: (valor) => t(valor === 1 ? 'textos.vezes.uma' : 'textos.vezes.varias', { n: n(valor) }),
  }
  const [porta, setPorta] = useState<Porta>('paginas')
  const [leitura, setLeitura] = useState<Leitura>('os-dois')
  const [modo, setModo] = useState(false)
  const { usos, lidas, pronto } = useUsos(paginas)
  const total = catalogo.reduce((soma, a) => soma + a.entradas.length, 0)

  useEffect(() => {
    const ler = () => setModo(document.documentElement.classList.contains('modo-textos'))
    ler()
    window.addEventListener('modo-textos', ler)
    return () => window.removeEventListener('modo-textos', ler)
  }, [])
  const trocarModo = () => {
    const ligar = !modo
    document.documentElement.classList.toggle('modo-textos', ligar)
    try {
      if (ligar) localStorage.setItem('modo-textos', '1')
      else localStorage.removeItem('modo-textos')
    } catch {
      // sem armazenamento, o modo vale só para esta página
    }
    window.dispatchEvent(new Event('modo-textos'))
  }

  return (
    <div className="textos">
      <div className="textos-controles">
        <div className="textos-escolha">
          <Text as="span" variant="muted-sm" id="textos-porta" {...m('textos.ler-por')}>
            {t('textos.ler-por')}
          </Text>
          <ToggleGroup.Root<Porta>
            attached
            aria-labelledby="textos-porta"
            value={[porta]}
            onValueChange={([v]) => v && setPorta(v)}
          >
            {(['paginas', 'palavras', 'tipos'] as const).map((p) => (
              <ToggleGroup.Item key={p} value={p} {...m(`textos.porta.${p}`)}>
                {t(`textos.porta.${p}`)}
              </ToggleGroup.Item>
            ))}
          </ToggleGroup.Root>
        </div>
        <div className="textos-escolha">
          <Text as="span" variant="muted-sm" id="textos-idioma" {...m('textos.idioma')}>
            {t('textos.idioma')}
          </Text>
          <ToggleGroup.Root<Leitura>
            attached
            aria-labelledby="textos-idioma"
            value={[leitura]}
            onValueChange={([v]) => v && setLeitura(v)}
          >
            {(['pt', 'en', 'os-dois'] as const).map((l) => (
              <ToggleGroup.Item key={l} value={l} {...m(`textos.idioma.${l}`)}>
                {t(`textos.idioma.${l}`)}
              </ToggleGroup.Item>
            ))}
          </ToggleGroup.Root>
        </div>
        <Button
          variant="outline"
          aria-pressed={modo}
          onClick={trocarModo}
          {...m(modo ? 'textos.modo.desligar' : 'textos.modo.ligar')}
        >
          {t(modo ? 'textos.modo.desligar' : 'textos.modo.ligar')}
        </Button>
      </div>
      <Text
        variant="muted-sm"
        as="p"
        role="status"
        {...m(pronto ? 'textos.contados' : 'textos.lendo')}
      >
        {pronto
          ? t('textos.contados', { total: n(total), paginas: n(paginas.length) })
          : t('textos.lendo', { lidas: n(lidas), total: n(paginas.length) })}
      </Text>
      {porta === 'paginas' && (
        <Roteiro
          catalogo={catalogo}
          leitura={leitura}
          usos={usos}
          paginas={paginas}
          pronto={pronto}
          ui={ui}
        />
      )}
      {porta === 'palavras' && (
        <Glossario catalogo={catalogo} usos={usos} paginas={paginas} pronto={pronto} ui={ui} />
      )}
      {porta === 'tipos' && <PorTipo catalogo={catalogo} leitura={leitura} ui={ui} />}
    </div>
  )
}
