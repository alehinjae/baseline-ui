#!/usr/bin/env node
// Servidor MCP do baseline-ui — ver docs/specs/0005-baseline-ui-mcp/ e ADR 0015.
// Expõe baseline.manifest.json, tokens/*.json e docs/guarantees.json como
// tools consultáveis, pra um agente não precisar ler node_modules na mão.
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { z } from 'zod'
import { loadVersion } from './data.mjs'
import { listComponents } from './tools/list-components.mjs'
import { getComponent } from './tools/get-component.mjs'
import { getTokens } from './tools/get-tokens.mjs'
import { getGuarantees } from './tools/get-guarantees.mjs'

// a versão é a do pacote instalado: o servidor descreve exatamente os
// componentes que o projeto tem, não os da última versão do repositório
const server = new McpServer(
  { name: 'baseline-ui-mcp', version: loadVersion() },
  {
    instructions:
      'Regras, exemplos e tokens do design system baseline-ui, na versão instalada neste projeto. Antes de escrever interface: chame list_components para ver o que existe e get_component para cada componente que for usar; siga as regras "must" e parta dos exemplos. Não invente componentes nem props. Para cor, espaço e tipografia, use só os tokens de get_tokens (variáveis CSS --bl-*).',
  },
)

const asText = (data) => ({ content: [{ type: 'text', text: JSON.stringify(data, null, 2) }] })

server.registerTool(
  'list_components',
  {
    title: 'Listar componentes',
    description:
      'Comece por aqui antes de escrever interface com o baseline-ui. Lista os componentes que existem, com a finalidade de cada um e o resumo técnico (tipo, partes, props, estados).',
  },
  async () => asText(listComponents()),
)

server.registerTool(
  'get_component',
  {
    title: 'Detalhar componente',
    description:
      'Chame antes de usar um componente. Retorna quando usar e quando não usar, regras obrigatórias (must) e recomendadas (should), teclado, exemplos de código testados e o contrato técnico (partes, props, estados, tokens).',
    inputSchema: { name: z.string().describe('Nome do componente, ex.: "Switch"') },
  },
  async ({ name }) => {
    try {
      return asText(getComponent(name))
    } catch (err) {
      return { ...asText({ error: err.message }), isError: true }
    }
  },
)

server.registerTool(
  'get_tokens',
  {
    title: 'Obter tokens',
    description: 'Retorna os tokens primitivos e semânticos (modos claro e escuro) do baseline-ui.',
  },
  async () => asText(getTokens()),
)

server.registerTool(
  'get_guarantees',
  {
    title: 'Obter garantias de acessibilidade',
    description:
      'Retorna as garantias de acessibilidade verificadas (foco, contraste, motion, área de toque). Sem argumento, retorna as garantias globais; com um nome de componente, funde com as específicas dele.',
    inputSchema: {
      component: z.string().optional().describe('Nome do componente, ex.: "Switch" (opcional)'),
    },
  },
  async ({ component }) => asText(getGuarantees(component)),
)

const transport = new StdioServerTransport()
await server.connect(transport)
