import { Button, ScrollArea, Stack, Text, ToggleGroup } from 'baseline-ui'
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type SyntheticEvent,
} from 'react'
import { usarTextos } from '../../textos/cliente'
import { CANTOS, CURVAS, DESENHO, useRaios, type Canto } from './dados'
import { Grupo, type Mensagem } from './Grupo'
import type { Curva } from './liquido'
import { animar, avancar, menosMovimento, mola, parada, pousar, ritmo } from './mola'

// chaves do catálogo de textos (área chat-liquido)
const RESPOSTAS = [
  'chat-liquido.resposta.1',
  'chat-liquido.resposta.2',
  'chat-liquido.resposta.3',
  'chat-liquido.resposta.4',
]
const INICIO = ['chat-liquido.inicio.1', 'chat-liquido.inicio.2']
const comecar = (t: (chave: string) => string): Mensagem[] =>
  INICIO.map((chave, i) => ({ id: i + 1, de: 'ela', texto: t(chave), chave }))

/** para rótulos que a tela não mostra: entram na contagem da página Textos */
const oculto = (chave: string) => ({ 'data-texto-oculto': chave })

const esperar = (ms: number) => new Promise((pronto) => setTimeout(pronto, ms / ritmo.escala))

function agrupar(mensagens: Mensagem[]) {
  const grupos: Mensagem[][] = []
  for (const m of mensagens) {
    const ultimo = grupos.at(-1)
    if (ultimo?.[0].de === m.de) ultimo.push(m)
    else grupos.push([m])
  }
  return grupos
}

export default function Conversa({ textos }: { textos: Record<string, string> }) {
  const { t, m } = usarTextos(textos)
  const [mensagens, setMensagens] = useState(() => comecar(t))
  const [rascunho, setRascunho] = useState(() => t(DESENHO[0]))
  const [canto, setCanto] = useState<Canto>('lg')
  const raios = useRaios()
  const [curva, setCurva] = useState<Curva>('continua')
  const [velocidade, setVelocidade] = useState('normal')
  const [ocupado, setOcupado] = useState(false)
  const digitando = mensagens.some((m) => m.digitando)

  const proximoId = useRef(INICIO.length + 1)
  const resposta = useRef(0)
  const rolo = useRef<HTMLDivElement>(null)
  const conteudo = useRef<HTMLDivElement>(null)
  const campo = useRef<HTMLDivElement>(null)
  const altura = useRef(0)
  const subida = useRef(mola(0, 0, 210, 27))
  const pararSubida = useRef<(() => void) | null>(null)

  // Chegou mensagem: as de cima não saltam, sobem abrindo espaço. Cada grupo chama
  // isto antes de medir, porque o efeito dele roda antes do efeito daqui; a partir
  // da segunda chamada não há mais diferença, e nada acontece.
  const abrirEspaco = useCallback(() => {
    const caixa = rolo.current
    const dentro = conteudo.current
    if (!caixa || !dentro) return
    const diferenca = altura.current ? dentro.offsetHeight - altura.current : 0
    altura.current = dentro.offsetHeight
    caixa.scrollTop = caixa.scrollHeight
    if (!diferenca || menosMovimento()) return
    const m = subida.current
    m.x += diferenca
    dentro.style.transform = `translateY(${m.x}px)`
    pararSubida.current?.()
    pararSubida.current = animar((dt) => {
      avancar(m, dt)
      const fim = parada(m)
      if (fim) pousar(m)
      dentro.style.transform = fim ? '' : `translateY(${m.x}px)`
      return !fim
    })
  }, [])
  useLayoutEffect(abrirEspaco, [abrirEspaco, mensagens])
  useEffect(() => () => pararSubida.current?.(), [])

  function enviar(texto: string, chave?: string) {
    const id = proximoId.current++
    setMensagens((atuais) => [...atuais, { id, de: 'eu', texto, chave, origem: 'campo' }])
  }

  function aoEnviar(evento: SyntheticEvent) {
    evento.preventDefault()
    const texto = rascunho.trim()
    if (!texto) return
    const frase = DESENHO.findIndex((chave) => t(chave) === texto)
    enviar(texto, DESENHO[frase])
    // deixa pronta a próxima frase do desenho, para testar só com Enter
    const proxima = DESENHO[frase + 1]
    setRascunho(proxima ? t(proxima) : '')
  }

  async function responder() {
    setOcupado(true)
    const id = proximoId.current++
    const chave = RESPOSTAS[resposta.current++ % RESPOSTAS.length]
    const texto = t(chave)
    setMensagens((a) => [...a, { id, de: 'ela', texto: '', origem: 'broto', digitando: true }])
    await esperar(1800)
    setMensagens((a) => a.map((m) => (m.id === id ? { ...m, texto, chave, digitando: false } : m)))
    setOcupado(false)
  }

  async function repetir() {
    setOcupado(true)
    altura.current = 0
    setMensagens(comecar(t))
    await esperar(500)
    for (const frase of DESENHO) {
      enviar(t(frase), frase)
      await esperar(1100)
    }
    setOcupado(false)
  }

  const apagar = () =>
    setMensagens((a) => a.map((m, i) => (i === a.length - 1 ? { ...m, saindo: true } : m)))
  const tirar = useCallback((id: number) => {
    setMensagens((a) => a.filter((m) => m.id !== id))
  }, [])

  return (
    <div className="mesa">
      <section
        className="chat"
        aria-label={t('chat-liquido.conversa-rotulo')}
        {...oculto('chat-liquido.conversa-rotulo')}
      >
        <header className="chat-topo">
          <Text as="h2" variant="h4" {...m('chat-liquido.contato')}>
            {t('chat-liquido.contato')}
          </Text>
          <Text
            variant="muted-sm"
            role="status"
            {...m(digitando ? 'chat-liquido.estado.digitando' : 'chat-liquido.estado.na-conversa')}
          >
            {t(digitando ? 'chat-liquido.estado.digitando' : 'chat-liquido.estado.na-conversa')}
          </Text>
        </header>
        {/* a barra passa por cima das mensagens: elas não pulam quando a conversa
            começa a rolar (Laboratório → Estrutura → Barra de rolagem) */}
        <ScrollArea
          className="rolo-area"
          role="log"
          aria-label={t('chat-liquido.mensagens-rotulo')}
          {...oculto('chat-liquido.mensagens-rotulo')}
          viewportRef={rolo}
        >
          <div className="conteudo" ref={conteudo}>
            {agrupar(mensagens).map((grupo) => (
              <Grupo
                key={grupo[0].id}
                lado={grupo[0].de}
                nome={t(grupo[0].de === 'eu' ? 'chat-liquido.voce' : 'chat-liquido.contato')}
                mensagens={grupo}
                raio={raios[canto]}
                curva={curva}
                campo={campo}
                aoSair={tirar}
                antesDeMedir={abrirEspaco}
              />
            ))}
          </div>
        </ScrollArea>
        <form className="compor" onSubmit={aoEnviar}>
          <div className="campo" ref={campo}>
            <input
              aria-label={t('chat-liquido.campo')}
              placeholder={t('chat-liquido.campo')}
              {...oculto('chat-liquido.campo')}
              autoComplete="off"
              value={rascunho}
              onChange={(e) => setRascunho(e.target.value)}
            />
            <Button
              type="submit"
              className="enviar"
              aria-label={t('chat-liquido.enviar')}
              {...oculto('chat-liquido.enviar')}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 19V5M6 11l6-6 6 6" />
              </svg>
            </Button>
          </div>
        </form>
      </section>

      <div className="controles">
        <Stack gap={3}>
          <Button
            onClick={repetir}
            disabled={ocupado}
            focusableWhenDisabled
            {...m('chat-liquido.repetir')}
          >
            {t('chat-liquido.repetir')}
          </Button>
          <Button
            variant="outline"
            onClick={responder}
            disabled={ocupado}
            focusableWhenDisabled
            {...m('chat-liquido.responder')}
          >
            {t('chat-liquido.responder')}
          </Button>
          <Button
            variant="outline"
            onClick={apagar}
            disabled={ocupado || !mensagens.length || mensagens.some((m) => m.saindo)}
            focusableWhenDisabled
            {...m('chat-liquido.apagar')}
          >
            {t('chat-liquido.apagar')}
          </Button>
        </Stack>
        <Stack gap={2}>
          <Text as="span" variant="h4" id="canto" {...m('chat-liquido.canto')}>
            {t('chat-liquido.canto')}
          </Text>
          <ToggleGroup.Root<Canto>
            attached
            aria-labelledby="canto"
            value={[canto]}
            onValueChange={([v]) => v && setCanto(v)}
          >
            {/* os tokens do sistema, com o valor da marca em uso */}
            {CANTOS.map((c) => (
              <ToggleGroup.Item key={c} value={c} data-dado>
                {c} · {raios[c]} px
              </ToggleGroup.Item>
            ))}
          </ToggleGroup.Root>
        </Stack>
        <Stack gap={2}>
          <Text as="span" variant="h4" id="curva" {...m('chat-liquido.curva')}>
            {t('chat-liquido.curva')}
          </Text>
          <ToggleGroup.Root<Curva>
            attached
            aria-labelledby="curva"
            value={[curva]}
            onValueChange={([v]) => v && setCurva(v)}
          >
            {CURVAS.map(({ valor, chave }) => (
              <ToggleGroup.Item key={valor} value={valor} {...m(chave)}>
                {t(chave)}
              </ToggleGroup.Item>
            ))}
          </ToggleGroup.Root>
        </Stack>
        <Stack gap={2}>
          <Text as="span" variant="h4" id="velocidade" {...m('chat-liquido.velocidade')}>
            {t('chat-liquido.velocidade')}
          </Text>
          <ToggleGroup.Root
            attached
            aria-labelledby="velocidade"
            value={[velocidade]}
            onValueChange={([v]) => {
              if (!v) return
              setVelocidade(v)
              ritmo.escala = v === 'lenta' ? 0.2 : 1
            }}
          >
            <ToggleGroup.Item value="normal" {...m('chat-liquido.velocidade.normal')}>
              {t('chat-liquido.velocidade.normal')}
            </ToggleGroup.Item>
            <ToggleGroup.Item value="lenta" {...m('chat-liquido.velocidade.lenta')}>
              {t('chat-liquido.velocidade.lenta')}
            </ToggleGroup.Item>
          </ToggleGroup.Root>
        </Stack>
      </div>
    </div>
  )
}
