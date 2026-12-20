import { Button, ScrollArea, Text } from 'baseline-ui'
import { useEffect, useRef, useState } from 'react'
import { usarTextos } from '../../textos/cliente'

type Textos = ReturnType<typeof usarTextos>

// chaves do catálogo de textos (área barra-de-rolagem)
const NOMES = Array.from({ length: 12 }, (_, i) => `barra-de-rolagem.pessoa.${i + 1}`)
// cabem 5 linhas: começa com 4, e a sexta faz a lista passar da altura
const INICIO = 4

// o nome de cada opção é `barra-de-rolagem.opcao.<id>`, e a regra, `….regra`
const OPCOES = ['nativa', 'reservada', 'flutuante'] as const

function Opcao({
  id,
  quantas,
  textos: { t, m },
}: {
  id: (typeof OPCOES)[number]
  quantas: number
  textos: Textos
}) {
  const nome = t(`barra-de-rolagem.opcao.${id}`)
  const lista = useRef<HTMLUListElement>(null)
  const [largura, setLargura] = useState<number>()

  useEffect(() => {
    const el = lista.current
    if (!el) return
    const observar = new ResizeObserver(() => setLargura(Math.round(el.clientWidth)))
    observar.observe(el)
    return () => observar.disconnect()
  }, [])

  const linhas = (
    <ul className="rolagem-linhas" ref={lista}>
      {NOMES.slice(0, quantas).map((pessoa, i) => (
        <li key={pessoa}>
          <span {...m(pessoa)}>{t(pessoa)}</span>
          <span
            className="rolagem-hora"
            data-dado
          >{`09:${String(10 + i * 4).padStart(2, '0')}`}</span>
        </li>
      ))}
    </ul>
  )

  return (
    <section className="rolagem-opcao" data-opcao={id}>
      <Text as="h2" variant="h4" {...m(`barra-de-rolagem.opcao.${id}`)}>
        {nome}
      </Text>
      <Text variant="muted-sm" as="p" {...m(`barra-de-rolagem.opcao.${id}.regra`)}>
        {t(`barra-de-rolagem.opcao.${id}.regra`)}
      </Text>
      {id === 'flutuante' ? (
        <ScrollArea className="rolagem-caixa" aria-label={nome} role="region">
          {linhas}
        </ScrollArea>
      ) : (
        // recebe foco para rolar com o teclado, como a flutuante
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        <div className="rolagem-caixa" role="region" aria-label={nome} tabIndex={0}>
          {linhas}
        </div>
      )}
      <p
        className="rolagem-medida"
        data-largura={largura}
        {...(largura ? m('barra-de-rolagem.largura') : {})}
      >
        {largura ? t('barra-de-rolagem.largura', { n: largura }) : '\u00a0'}
      </p>
    </section>
  )
}

export default function Rolagem({ textos }: { textos: Record<string, string> }) {
  const lidos = usarTextos(textos)
  const { t, m } = lidos
  const [quantas, setQuantas] = useState(INICIO)
  const linhas = quantas === 1 ? 'barra-de-rolagem.linhas.uma' : 'barra-de-rolagem.linhas.varias'

  return (
    <div className="rolagem">
      <div className="rolagem-controles">
        <Button
          onClick={() => setQuantas((n) => n + 1)}
          disabled={quantas >= NOMES.length}
          {...m('barra-de-rolagem.mais')}
        >
          {t('barra-de-rolagem.mais')}
        </Button>
        <Button
          variant="outline"
          onClick={() => setQuantas((n) => n - 1)}
          disabled={quantas <= 1}
          {...m('barra-de-rolagem.menos')}
        >
          {t('barra-de-rolagem.menos')}
        </Button>
        <Text variant="muted-sm" role="status" {...m(linhas)}>
          {t(linhas, { n: quantas })}
        </Text>
      </div>

      <div className="rolagem-opcoes">
        {OPCOES.map((id) => (
          <Opcao key={id} id={id} quantas={quantas} textos={lidos} />
        ))}
      </div>
    </div>
  )
}
