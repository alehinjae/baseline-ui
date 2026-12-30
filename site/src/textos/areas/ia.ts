import { ferramentas, trocas } from '../../lib/ia'
import traducoes from '../ia.en.json'
import type { Area, Entrada, Tipo } from '../tipos'

/**
 * O português das tools vem de `mcp-server/README.md`, e o dos nomes que não
 * existem, de `notAvailable` no manifest. O inglês fica em `ia.en.json`, achado
 * pelo próprio texto em português: se a fonte muda, a tradução deixa de ser achada.
 */
const daFonte = (grupo: keyof typeof traducoes, tipo: Tipo, pt: string, cenario?: string) => {
  const en = (traducoes[grupo] as Record<string, string>)[pt]
  const e: Entrada = { tipo, pt, en: en || pt }
  if (cenario) e.cenario = cenario
  if (!en)
    e.nota =
      'Sem tradução: o texto mudou na fonte ou é novo. Traduza em site/src/textos/ia.en.json.'
  return e
}

export const ia = {
  id: 'ia',
  ordem: 40,
  nome: 'Usar com IA',
  grupo: 'Página',
  descricao:
    'Como conectar o MCP num projeto. As tools vêm de mcp-server/README.md e os nomes que não existem, do manifest; o inglês deles, de ia.en.json.',
  entradas: {
    aba: { tipo: 'titulo', onde: 'buscadores', pt: 'Usar com IA', en: 'Use with AI' },
    buscadores: {
      tipo: 'buscadores',
      onde: 'buscadores',
      pt: 'Como dar a um agente de IA as regras, os exemplos e os tokens do baseline-ui.',
      en: 'How to give an AI agent the rules, examples and tokens of baseline-ui.',
    },
    titulo: { tipo: 'titulo', pt: 'Usar com IA', en: 'Use with AI' },
    resumo: {
      tipo: 'paragrafo',
      pt: 'O baseline-ui traz um servidor MCP: a IA consulta as regras e os exemplos da versão instalada, em vez de adivinhar.',
      en: 'baseline-ui ships with an MCP server: the AI looks up the rules and examples of the installed version instead of guessing.',
    },
    'conectar-titulo': {
      tipo: 'titulo',
      pt: 'Conectar num projeto',
      en: 'Connect it to a project',
    },
    'instalar-titulo': { tipo: 'titulo', pt: 'Instale o baseline-ui', en: 'Install baseline-ui' },
    'instalar-copiar': {
      tipo: 'rotulo',
      onde: 'leitor',
      cenario: 'Completa o nome do botão Copiar',
      pt: 'o comando de instalação',
      en: 'the install command',
    },
    'ligar-titulo': {
      tipo: 'titulo',
      pt: 'Ligue as regras no projeto',
      en: 'Turn the rules on in the project',
    },
    'ligar-copiar': {
      tipo: 'rotulo',
      onde: 'leitor',
      cenario: 'Completa o nome do botão Copiar',
      pt: 'o comando que liga as regras',
      en: 'the command that turns the rules on',
    },
    'ligar-texto': {
      tipo: 'paragrafo',
      pt: 'Troque `src` pelas pastas da sua tela. O comando liga o servidor, escreve as regras no `AGENTS.md`, confere a tela no GitHub e avisa com um PR quando sai versão nova. Sem `--write`, ele só mostra o que mudaria.',
      en: 'Replace `src` with the folders of your screen. The command connects the server, writes the rules in `AGENTS.md`, checks the screen on GitHub and opens a PR when a new version is out. Without `--write`, it only shows what would change.',
    },
    'reabrir-titulo': { tipo: 'titulo', pt: 'Reabra o agente', en: 'Reopen the agent' },
    'reabrir-texto': {
      tipo: 'paragrafo',
      pt: 'Aprove o servidor, se ele perguntar. Ele roda no seu computador e não usa a rede.',
      en: 'Approve the server if it asks. It runs on your computer and doesn’t use the network.',
    },
    'consultar-titulo': {
      tipo: 'titulo',
      pt: 'O que a IA pode consultar',
      en: 'What the AI can look up',
    },
    ...Object.fromEntries(
      ferramentas.map(({ chave, descricao }) => [
        `ferramenta.${chave}`,
        daFonte('ferramentas', 'descricao', descricao, 'Tool do MCP'),
      ]),
    ),
    'conferir-titulo': {
      tipo: 'titulo',
      pt: 'Conferir a tela que ela escreveu',
      en: 'Check the screen it wrote',
    },
    'conferir-texto': {
      tipo: 'paragrafo',
      pt: 'O pacote traz um comando que lê o código da tela. Ele reprova botão, tabela ou quadro feito à mão, e estilo por cima de componente.',
      en: 'The package ships with a command that reads the screen’s code. It fails handmade buttons, tables or boxes, and styles on top of components.',
    },
    'conferir-copiar': {
      tipo: 'rotulo',
      onde: 'leitor',
      cenario: 'Completa o nome do botão Copiar',
      pt: 'o comando de conferência',
      en: 'the check command',
    },
    'conferir-ligar': {
      tipo: 'paragrafo',
      pt: 'No GitHub, o `baseline-init` já o liga. O que ele reprova está no pacote, em `docs/check.md`.',
      en: 'On GitHub, `baseline-init` already turns it on. What it fails is in the package, in `docs/check.md`.',
    },
    'trocas-titulo': {
      tipo: 'titulo',
      pt: 'Quando ela pede o que não existe',
      en: 'When it asks for something that doesn’t exist',
    },
    'trocas-texto': {
      tipo: 'paragrafo',
      pt: 'IAs costumam supor componentes de outras bibliotecas. Para estes nomes, a resposta já traz a alternativa:',
      en: 'AIs often assume components from other libraries. For these names, the answer already brings the alternative:',
    },
    ...Object.fromEntries(
      trocas.flatMap(({ name, instead }) => [
        [`troca.${name}`, { tipo: 'nome', pt: name, en: name } satisfies Entrada],
        [`troca.${name}.em-vez`, daFonte('notAvailable', 'regra', instead, 'O que usar no lugar')],
      ]),
    ),
  },
} satisfies Area
