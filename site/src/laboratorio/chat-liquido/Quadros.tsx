import { Text } from 'baseline-ui'
import { usarTextos } from '../../textos/cliente'
import { CANTOS, DESENHO, useRaios } from './dados'
import { Grupo } from './Grupo'

/** Os quadros do desenho original, parados, em cada canto e com a curva que o chat usa. */
export function Quadros({ textos }: { textos: Record<string, string> }) {
  const { t } = usarTextos(textos)
  const raios = useRaios()
  return CANTOS.map((canto) => (
    <section className="cantos" key={canto}>
      <Text as="h2" variant="h4" data-dado>
        radius.{canto} · {raios[canto]} px
      </Text>
      <div className="quadros">
        {[1, 2, 3].map((n) => (
          <div className="quadro" key={n}>
            <Grupo
              lado="eu"
              nome={t('canto-das-mensagens.grupo-rotulo', { n, canto, px: raios[canto] })}
              raio={raios[canto]}
              curva="continua"
              mensagens={DESENHO.slice(0, n).map((chave, id) => ({
                id,
                de: 'eu',
                texto: t(chave),
                chave,
              }))}
            />
          </div>
        ))}
      </div>
    </section>
  ))
}
