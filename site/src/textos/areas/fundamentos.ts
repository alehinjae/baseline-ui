import { requirements } from '../../../../scripts/contrast.mjs'
import { chaveDoUso } from '../../lib/tokens'
import traducoes from '../contraste.en.json'
import type { Area, Entrada } from '../tipos'

const emIngles = traducoes as Record<string, string>
const maiuscula = (texto: string) => `${texto[0]!.toUpperCase()}${texto.slice(1)}`

/**
 * O uso de cada par de cores vem de `scripts/contrast.mjs`, a mesma lista que o
 * build confere. O inglês fica em `contraste.en.json`, achado pelo texto em português.
 */
const usos = Object.fromEntries(
  (requirements as { fg: string; bg: string; context: string }[]).map(({ fg, bg, context }) => {
    const en = emIngles[context]
    const e: Entrada = {
      tipo: 'descricao',
      pt: maiuscula(context),
      en: maiuscula(en || context),
      cenario: 'Tabela de contraste',
    }
    if (!en)
      e.nota =
        'Sem tradução: o texto mudou em scripts/contrast.mjs ou é novo. Traduza em contraste.en.json.'
    return [chaveDoUso(fg, bg), e]
  }),
)

export const fundamentos = {
  id: 'fundamentos',
  ordem: 30,
  nome: 'Fundamentos',
  grupo: 'Página',
  descricao:
    'Cores, contraste, espaço, tipografia, cantos, sombras, alturas e movimento de cada marca.',
  entradas: {
    buscadores: {
      tipo: 'buscadores',
      onde: 'buscadores',
      pt: 'Cores com o contraste medido, espaços, tipografia, cantos e sombras do baseline-ui.',
      en: 'Colors with measured contrast, spacing, typography, corners and shadows in baseline-ui.',
    },
    titulo: {
      tipo: 'titulo',
      pt: 'Fundamentos',
      en: 'Foundations',
      nota: 'Também é o título da aba.',
    },
    resumo: {
      tipo: 'paragrafo',
      pt: 'As decisões visuais que todos os componentes compartilham. Tudo aqui vem dos arquivos de tokens.',
      en: 'The visual decisions every component shares. Everything here comes from the token files.',
    },
    'marcas.titulo': { tipo: 'titulo', pt: 'Marcas', en: 'Brands' },
    'marcas.texto': {
      tipo: 'paragrafo',
      pt: 'Cada produto tem um arquivo com as próprias cores, letra, cantos, alturas e movimento. O comando `baseline-theme` transforma esse arquivo em CSS e recusa cores sem contraste. A Feira é uma marca inventada, só para provar que os componentes aceitam outra aparência.',
      en: 'Each product has a file with its own colors, type, corners, heights and motion. The `baseline-theme` command turns that file into CSS and rejects colors without enough contrast. Feira is a made-up brand, only there to prove the components accept another look.',
    },
    'marcas.ver-feira': {
      tipo: 'botao',
      pt: 'Ver na marca Feira',
      en: 'View in the Feira brand',
      cenario: 'Com a marca Padrão.',
    },
    'marcas.ver-padrao': {
      tipo: 'botao',
      pt: 'Ver na marca Padrão',
      en: 'View in the default brand',
      cenario: 'Com a marca Feira.',
    },
    'contraste.titulo': { tipo: 'titulo', pt: 'Contraste', en: 'Contrast' },
    'contraste.texto': {
      tipo: 'paragrafo',
      pt: 'Cada par abaixo tem um mínimo obrigatório: 4,5 para texto e 3 para bordas, foco e barras. Se uma cor mudar e um par ficar abaixo dele, o build falha.',
      en: 'Each pair below has a required minimum: 4.5 for text and 3 for borders, focus and bars. If a color changes and a pair falls below it, the build fails.',
    },
    'contraste.legenda': {
      tipo: 'rotulo',
      onde: 'leitor',
      pt: 'Contraste de cada par de cores, nos dois temas',
      en: 'Contrast of each color pair, in both themes',
    },
    'contraste.amostra': {
      tipo: 'nome',
      pt: 'Amostra',
      en: 'Sample',
      cenario: 'Cabeçalho da tabela',
    },
    'contraste.uso': { tipo: 'nome', pt: 'Uso', en: 'Use', cenario: 'Cabeçalho da tabela' },
    'contraste.claro': { tipo: 'nome', pt: 'Claro', en: 'Light', cenario: 'Cabeçalho da tabela' },
    'contraste.escuro': { tipo: 'nome', pt: 'Escuro', en: 'Dark', cenario: 'Cabeçalho da tabela' },
    'contraste.minimo': {
      tipo: 'nome',
      pt: 'Mínimo',
      en: 'Minimum',
      cenario: 'Cabeçalho da tabela',
    },
    ...usos,
    'contraste.sobre': {
      tipo: 'descricao',
      pt: 'sobre',
      en: 'on',
      cenario: 'Tabela de contraste',
      nota: 'Fica entre os nomes de dois tokens: text sobre bg.',
    },
    'paleta.titulo': { tipo: 'titulo', pt: 'Paleta', en: 'Palette' },
    'paleta.texto': {
      tipo: 'paragrafo',
      pt: 'As cores brutas. Os componentes não usam estas direto: usam nomes de função, como `text` e `accent`, que mudam entre claro e escuro.',
      en: 'The raw colors. Components don’t use these directly: they use role names, like `text` and `accent`, that change between light and dark.',
    },
    'espaco.titulo': { tipo: 'titulo', pt: 'Espaço', en: 'Spacing' },
    'tipografia.titulo': { tipo: 'titulo', pt: 'Tipografia', en: 'Typography' },
    'tipografia.texto': {
      tipo: 'paragrafo',
      pt: 'Usa fontes que já vêm em cada aparelho, sem baixar nada. São {tamanhos} tamanhos e {pesos} pesos.',
      en: 'It uses fonts that already come with each device, with nothing to download. There are {tamanhos} sizes and {pesos} weights.',
    },
    'tipografia.amostra': {
      tipo: 'paragrafo',
      pt: 'Sólido no que importa',
      en: 'Solid where it matters',
      nota: 'A mesma frase em cada tamanho de letra.',
    },
    'formas.titulo': { tipo: 'titulo', pt: 'Cantos e sombras', en: 'Corners and shadows' },
    'formas.redondo': {
      tipo: 'descricao',
      pt: 'sempre redondo',
      en: 'always round',
      cenario: 'No canto radius.full, no lugar do valor.',
    },
    'alturas.titulo': { tipo: 'titulo', pt: 'Altura dos controles', en: 'Control heights' },
    'alturas.texto': {
      tipo: 'paragrafo',
      pt: 'Com mouse, cada marca escolhe as suas. Em tela de toque, nenhum controle tem menos de 44px, em qualquer marca.',
      en: 'With a mouse, each brand picks its own. On touch screens, no control is smaller than 44px, in any brand.',
    },
    'alturas.pequeno': { tipo: 'nome', pt: 'Pequeno', en: 'Small' },
    'alturas.medio': { tipo: 'nome', pt: 'Médio', en: 'Medium' },
    'alturas.grande': { tipo: 'nome', pt: 'Grande', en: 'Large' },
    'movimento.titulo': { tipo: 'titulo', pt: 'Movimento', en: 'Motion' },
    'movimento.texto': {
      tipo: 'paragrafo',
      pt: 'Quem pede menos movimento no aparelho recebe todas elas zeradas.',
      en: 'People who ask their device for less motion get all of them set to zero.',
    },
    'movimento.fast': {
      tipo: 'descricao',
      pt: 'Resposta ao cursor e ao toque',
      en: 'Response to the cursor and to touch',
    },
    'movimento.base': {
      tipo: 'descricao',
      pt: 'Abrir, fechar e trocar de estado',
      en: 'Opening, closing and changing state',
    },
    'movimento.slow': {
      tipo: 'descricao',
      pt: 'Valor que muda de tamanho, como uma barra',
      en: 'A value that changes size, like a bar',
    },
  },
} satisfies Area
