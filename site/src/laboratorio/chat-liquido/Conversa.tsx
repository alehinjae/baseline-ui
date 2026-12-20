import { Button, Stack, Text, ToggleGroup } from 'baseline-ui'
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type SyntheticEvent,
} from 'react'
import { Grupo, type Mensagem } from './Grupo'
import type { Curva } from './liquido'
import { animar, avancar, menosMovimento, mola, parada, pousar, ritmo } from './mola'

const DESENHO = [
  'Oi, tudo bem?',
  'Você vai hoje lá? Lembra?',
  'Se não for, não tem problema, pode ser amanhã',
]
const RESPOSTAS = [
  'Vou sim!',
  'Só saio do trabalho às sete, pode ser mais tarde?',
  'Te aviso quando estiver chegando',
  'Combinado',
]
const INICIO: Mensagem[] = [
  { id: 1, de: 'ela', texto: 'Oi! Você viu o convite?' },
  { id: 2, de: 'ela', texto: 'É hoje à noite, lá na praça' },
]

const CURVAS: { valor: Curva; nome: string; regra: string }[] = [
  { valor: 'desenho', nome: 'Original', regra: 'A do desenho: 12 px para fora, 6 px para dentro.' },
  { valor: 'igual', nome: 'Igual', regra: 'O mesmo arco para fora e para dentro.' },
  {
    valor: 'continua',
    nome: 'Contínua',
    regra: 'A superfície se alisa, como água. Um degrau pequeno vira uma onda.',
  },
]
// larguras parecidas, para juntar degraus pequenos, médios e grandes
const DEGRAUS = ['Você vem hoje?', 'Você vem hoje? :)', 'Vem hoje?', 'A gente te espera', 'Até já']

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

export default function Conversa() {
  const [mensagens, setMensagens] = useState(INICIO)
  const [rascunho, setRascunho] = useState(DESENHO[0])
  const [canto, setCanto] = useState('12')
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

  function enviar(texto: string) {
    const id = proximoId.current++
    setMensagens((atuais) => [...atuais, { id, de: 'eu', texto, origem: 'campo' }])
  }

  function aoEnviar(evento: SyntheticEvent) {
    evento.preventDefault()
    const texto = rascunho.trim()
    if (!texto) return
    enviar(texto)
    // deixa pronta a próxima frase do desenho, para testar só com Enter
    setRascunho(DESENHO[DESENHO.indexOf(texto) + 1] ?? '')
  }

  async function responder() {
    setOcupado(true)
    const id = proximoId.current++
    const texto = RESPOSTAS[resposta.current++ % RESPOSTAS.length]
    setMensagens((a) => [...a, { id, de: 'ela', texto: '', origem: 'broto', digitando: true }])
    await esperar(1800)
    setMensagens((a) => a.map((m) => (m.id === id ? { ...m, texto, digitando: false } : m)))
    setOcupado(false)
  }

  async function repetir() {
    setOcupado(true)
    altura.current = 0
    setMensagens(INICIO)
    await esperar(500)
    for (const frase of DESENHO) {
      enviar(frase)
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
      <section className="chat" aria-label="Conversa com Ana">
        <header className="chat-topo">
          <Text as="h2" variant="h4">
            Ana
          </Text>
          <Text variant="muted-sm" role="status">
            {digitando ? 'digitando' : 'na conversa'}
          </Text>
        </header>
        {/* recebe foco para rolar com o teclado */}
        {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
        <div className="rolo" ref={rolo} role="log" aria-label="Mensagens" tabIndex={0}>
          <div className="conteudo" ref={conteudo}>
            {agrupar(mensagens).map((grupo) => (
              <Grupo
                key={grupo[0].id}
                lado={grupo[0].de}
                nome={grupo[0].de === 'eu' ? 'Você' : 'Ana'}
                mensagens={grupo}
                raio={Number(canto)}
                curva={curva}
                campo={campo}
                aoSair={tirar}
                antesDeMedir={abrirEspaco}
              />
            ))}
          </div>
        </div>
        <form className="compor" onSubmit={aoEnviar}>
          <div className="campo" ref={campo}>
            <input
              aria-label="Mensagem"
              placeholder="Mensagem"
              autoComplete="off"
              value={rascunho}
              onChange={(e) => setRascunho(e.target.value)}
            />
            <Button type="submit" className="enviar" aria-label="Enviar">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 19V5M6 11l6-6 6 6" />
              </svg>
            </Button>
          </div>
        </form>
      </section>

      <div className="controles">
        <Stack gap={3}>
          <Button onClick={repetir} disabled={ocupado} focusableWhenDisabled>
            Repetir a conversa
          </Button>
          <Button variant="outline" onClick={responder} disabled={ocupado} focusableWhenDisabled>
            Ana responde
          </Button>
          <Button
            variant="outline"
            onClick={apagar}
            disabled={ocupado || !mensagens.length || mensagens.some((m) => m.saindo)}
            focusableWhenDisabled
          >
            Apagar a última
          </Button>
        </Stack>
        <Stack gap={2}>
          <Text as="span" variant="h4" id="canto">
            Canto
          </Text>
          <ToggleGroup.Root
            attached
            aria-labelledby="canto"
            value={[canto]}
            onValueChange={([v]) => v && setCanto(v)}
          >
            <ToggleGroup.Item value="4">4 px</ToggleGroup.Item>
            <ToggleGroup.Item value="12">12 px</ToggleGroup.Item>
          </ToggleGroup.Root>
        </Stack>
        <Stack gap={2}>
          <Text as="span" variant="h4" id="curva">
            Curva do degrau
          </Text>
          <ToggleGroup.Root<Curva>
            attached
            aria-labelledby="curva"
            value={[curva]}
            onValueChange={([v]) => v && setCurva(v)}
          >
            {CURVAS.map(({ valor, nome }) => (
              <ToggleGroup.Item key={valor} value={valor}>
                {nome}
              </ToggleGroup.Item>
            ))}
          </ToggleGroup.Root>
        </Stack>
        <Stack gap={2}>
          <Text as="span" variant="h4" id="velocidade">
            Velocidade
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
            <ToggleGroup.Item value="normal">Normal</ToggleGroup.Item>
            <ToggleGroup.Item value="lenta">Lenta</ToggleGroup.Item>
          </ToggleGroup.Root>
        </Stack>
      </div>
    </div>
  )
}

/** As três regras lado a lado: no tamanho real e com lente de aumento. */
export function Curvas() {
  const mensagens = DEGRAUS.map((texto, id): Mensagem => ({ id, de: 'eu', texto }))
  return (
    <div className="curvas">
      {CURVAS.map(({ valor, nome, regra }) => (
        <div key={valor}>
          <Text as="h3" variant="h4">
            {nome}
          </Text>
          <Text variant="muted-sm" as="p">
            {regra}
          </Text>
          <div className="amostra">
            <Grupo
              lado="eu"
              nome={`Curva: ${nome}`}
              raio={12}
              curva={valor}
              mensagens={mensagens}
            />
          </div>
          <div className="lente" aria-hidden="true">
            <div className="amostra">
              <Grupo lado="eu" nome={nome} raio={12} curva={valor} mensagens={mensagens} />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

/** Os seis quadros do desenho original, parados. */
export function Quadros() {
  return (
    <div className="quadros">
      {[4, 12].flatMap((raio) =>
        [1, 2, 3].map((n) => (
          <div className="quadro" key={`${raio}-${n}`}>
            <Grupo
              lado="eu"
              nome={`${n} de 3, canto de ${raio} px`}
              raio={raio}
              mensagens={DESENHO.slice(0, n).map((texto, id) => ({ id, de: 'eu', texto }))}
            />
          </div>
        )),
      )}
    </div>
  )
}
