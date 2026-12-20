import { chaveDaSecao, paraMostrar, versoes } from '../../lib/novidades'
import traducoes from '../novidades.en.json'
import type { Area, Entrada, Tipo } from '../tipos'

const emIngles = traducoes as Record<string, string>

/**
 * O português vem do `CHANGELOG.md`. O inglês fica em `novidades.en.json`, achado
 * pelo texto exato do markdown (um item de várias linhas vira uma linha só): se o
 * changelog muda, a tradução deixa de ser achada e a entrada ganha a nota.
 */
const doChangelog = (tipo: Tipo, pt: string, cenario: string): Entrada => {
  const en = emIngles[pt]
  const e: Entrada = { tipo, pt: paraMostrar(pt), en: paraMostrar(en || pt), cenario }
  if (!en)
    e.nota =
      'Sem tradução: o texto mudou no CHANGELOG.md ou é novo. Traduza em site/src/textos/novidades.en.json.'
  return e
}

export const novidades = {
  id: 'novidades',
  ordem: 60,
  nome: 'Novidades',
  grupo: 'Página',
  descricao:
    'O que mudou em cada versão. O português vem do CHANGELOG.md; o inglês, de novidades.en.json.',
  entradas: {
    aba: { tipo: 'titulo', onde: 'buscadores', pt: 'Novidades', en: 'What’s new' },
    buscadores: {
      tipo: 'buscadores',
      onde: 'buscadores',
      pt: 'O que mudou em cada versão do baseline-ui.',
      en: 'What changed in each version of baseline-ui.',
    },
    titulo: { tipo: 'titulo', pt: 'Novidades', en: 'What’s new' },
    resumo: {
      tipo: 'paragrafo',
      pt: 'O que mudou em cada versão, da mais nova para a mais antiga.',
      en: 'What changed in each version, from newest to oldest.',
    },
    // na ordem de leitura; o título de uma seção se repete de versão em versão e
    // fica uma entrada só, onde aparece primeiro
    ...Object.fromEntries(
      versoes.flatMap(({ numero, chave, nome, secoes }) => {
        let i = 0
        return [
          ...(nome
            ? [[`${chave}.nome`, doChangelog('nome', nome, `Nome da versão ${numero}`)]]
            : []),
          ...secoes.flatMap(({ titulo, itens }) => [
            [`secao.${chaveDaSecao(titulo)}`, doChangelog('titulo', titulo, 'Seção de uma versão')],
            ...itens.map((item) => [
              `${chave}.${i++}`,
              doChangelog('paragrafo', item, `Versão ${numero}`),
            ]),
          ]),
        ]
      }),
    ),
  },
} satisfies Area
