import { Text } from 'baseline-ui'
import { usarTextos } from '../../textos/cliente'
import { CURVAS } from './dados'
import { Grupo, type Mensagem } from './Grupo'

// larguras parecidas, para juntar degraus pequenos, médios e grandes (chaves do catálogo)
const DEGRAUS = [1, 2, 3, 4, 5].map((n) => `curva-entre-formas.degrau.${n}`)

/** As três regras lado a lado: no tamanho real e com lente de aumento. */
export function Curvas({ textos }: { textos: Record<string, string> }) {
  const { t, m } = usarTextos(textos)
  const mensagens = DEGRAUS.map((chave, id): Mensagem => ({ id, de: 'eu', texto: t(chave), chave }))
  return (
    <div className="curvas">
      {CURVAS.map(({ valor, chave }) => (
        <div key={valor}>
          <Text as="h2" variant="h4" {...m(chave)}>
            {t(chave)}
          </Text>
          <Text variant="muted-sm" as="p" {...m(`${chave}.regra`)}>
            {t(`${chave}.regra`)}
          </Text>
          <div className="amostra">
            <Grupo
              lado="eu"
              nome={t('curva-entre-formas.grupo-rotulo', { nome: t(chave) })}
              raio={12}
              curva={valor}
              mensagens={mensagens}
            />
          </div>
          <div className="lente" aria-hidden="true">
            <div className="amostra">
              <Grupo lado="eu" nome={t(chave)} raio={12} curva={valor} mensagens={mensagens} />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
