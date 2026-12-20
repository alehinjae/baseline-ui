import { garantias } from '../../lib/garantias'
import traducoes from '../garantias.en.json'
import type { Area, Entrada, Tipo } from '../tipos'

const emIngles = traducoes as Record<string, string>

/** A garantia vem sem maiúscula e sem ponto: na página, ela vira frase. */
const frase = (texto: string) => `${texto[0]!.toUpperCase()}${texto.slice(1)}.`

/**
 * O português das garantias vem de `docs/guarantees.json`, que o MCP também lê. O
 * inglês fica em `garantias.en.json`, achado pelo próprio texto em português.
 */
function daFonte(tipo: Tipo, pt: string, cenario: string, comoFrase = false): Entrada {
  const en = emIngles[pt]
  const forma = comoFrase ? frase : (texto: string) => texto
  const e: Entrada = { tipo, pt: forma(pt), en: forma(en || pt), cenario }
  if (!en)
    e.nota =
      'Sem tradução: o texto mudou em docs/guarantees.json ou é novo. Traduza em garantias.en.json.'
  return e
}

const entradasDasGarantias = Object.fromEntries(
  garantias.flatMap(({ chave, title, guarantee, source }) => [
    [`${chave}.titulo`, daFonte('titulo', title, 'Garantia')],
    [`${chave}.texto`, daFonte('descricao', guarantee, 'Garantia', true)],
    [`${chave}.fonte`, daFonte('descricao', source, 'Onde a garantia é verificada')],
  ]),
)

export const qualidade = {
  id: 'qualidade',
  ordem: 50,
  nome: 'Qualidade',
  grupo: 'Página',
  descricao:
    'O que o baseline-ui garante e o que ainda depende de uma pessoa. As garantias vêm de docs/guarantees.json; o inglês, de garantias.en.json.',
  entradas: {
    buscadores: {
      tipo: 'buscadores',
      onde: 'buscadores',
      pt: 'O que o baseline-ui garante, onde cada garantia é verificada e o que ainda depende de uma pessoa.',
      en: 'What baseline-ui guarantees, where each guarantee is checked and what still depends on a person.',
    },
    titulo: {
      tipo: 'titulo',
      pt: 'Qualidade',
      en: 'Quality',
      nota: 'Também é o título da aba.',
    },
    resumo: {
      tipo: 'paragrafo',
      pt: 'Cada garantia tem uma verificação que roda a cada mudança, para o erro aparecer antes de chegar a um produto.',
      en: 'Each guarantee has a check that runs on every change, so the error shows up before it reaches a product.',
    },
    'verificado.titulo': {
      tipo: 'titulo',
      pt: 'Verificado a cada mudança',
      en: 'Checked on every change',
    },
    ...entradasDasGarantias,
    'em-componente': {
      tipo: 'link',
      pt: 'em [{nome}]({endereco})',
      en: 'in [{nome}]({endereco})',
      cenario: 'Garantia de um componente só.',
    },
    'onde.build': { tipo: 'nome', pt: 'No build', en: 'At build time' },
    'onde.browser': { tipo: 'nome', pt: 'No navegador', en: 'In the browser' },
    'onde.nota': {
      tipo: 'paragrafo',
      pt: '**No build:** se falhar, a versão nem é gerada. **No navegador:** testes abrem este site no Chromium e usam os componentes de verdade.',
      en: '**At build time:** if it fails, the version isn’t even generated. **In the browser:** tests open this site in Chromium and use the real components.',
    },
    'pessoa.titulo': {
      tipo: 'titulo',
      pt: 'Ainda depende de uma pessoa',
      en: 'Still up to a person',
    },
    'pessoa.leitor': {
      tipo: 'paragrafo',
      pt: '**Leitor de tela.** Os testes conferem o que é informado a ele, não como soa para quem ouve.',
      en: '**Screen readers.** The tests check what’s passed to them, not how it sounds to the listener.',
    },
    'pessoa.navegadores': {
      tipo: 'paragrafo',
      pt: '**Safari e Firefox.** Os testes automáticos rodam só no Chromium.',
      en: '**Safari and Firefox.** The automated tests run only in Chromium.',
    },
    'pessoa.toque': {
      tipo: 'paragrafo',
      pt: '**Área de toque dos outros controles.** Só o Switch tem um mínimo verificado.',
      en: '**Touch area of the other controls.** Only Switch has a checked minimum.',
    },
    'pessoa.uso': {
      tipo: 'paragrafo',
      pt: '**O uso em cada produto.** Um componente acessível ainda pode ser usado do jeito errado. As regras de cada página ajudam a evitar isso.',
      en: '**How each product uses it.** An accessible component can still be used the wrong way. The rules on each page help avoid that.',
    },
  },
} satisfies Area
