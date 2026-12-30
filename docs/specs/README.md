# Specs do baseline-ui

Iniciativas transversais, com critério de aceite e prazo de "feito" —
diferente de `docs/roadmap.md` (que cobre só o horizonte de vocabulário
de componentes: o que entra depois, quando a ponte Figma acontece) e de
`docs/decisions/` (que registra decisões arquiteturais permanentes, uma
vez tomadas).

Cada spec vive em `NNNN-nome-kebab-case/`, numerada com 4 dígitos
espelhando `docs/decisions/000N-*` — as duas séries se citam cruzado
(spec → ADR, ADR → spec) sem ambiguidade.

## Ciclo de vida

1. **`spec.md`** — o quê e por quê. Escrito antes de qualquer código:
   problema, objetivos, não-objetivos, critério de aceite.
2. **`plan.md`** — o como. Design técnico, arquivo por arquivo onde
   relevante. Só produz uma ADR nova se contiver uma decisão real com
   alternativas rejeitadas — adoção de ferramental padrão sem trade-off
   não gera ADR.
3. **`tasks.md`** — passos sequenciados e verificáveis, cada um pensado
   pra ser um commit revisável sozinho.

Status de cada spec fica na primeira linha do próprio `spec.md`
(`Status: draft | active | done`), mesmo padrão das ADRs — sem pasta de
arquivamento separada; o histórico do git já documenta quando foi feito.

Template em [`_template/`](./_template/).

## Specs ativas

| #                                                        | Nome                              | Status | Cobre                                                                           |
| -------------------------------------------------------- | --------------------------------- | ------ | ------------------------------------------------------------------------------- |
| [0001](./0001-tooling-foundation/spec.md)                | tooling-foundation                | done   | CI/CD, ESLint, Prettier, Husky                                                  |
| [0002](./0002-accessibility-contract-completion/spec.md) | accessibility-contract-completion | done   | Área de toque do Switch (44×44), teste de regressão de `prefers-reduced-motion` |
| [0003](./0003-generated-documentation/spec.md)           | generated-documentation           | done   | Docs geradas do manifest, `AGENTS.md`, `llms.txt`, `CONTRIBUTING.md`            |
| [0004](./0004-token-and-type-contract-hygiene/spec.md)   | token-and-type-contract-hygiene   | done   | Tipos `*Props` nomeados, union types, limpeza de tokens hardcoded               |
| [0005](./0005-baseline-ui-mcp/spec.md)                   | baseline-ui-mcp                   | done   | Servidor MCP expondo manifest + tokens + garantias                              |
| [0006](./0006-usage-rules-and-examples/spec.md)          | usage-rules-and-examples          | done   | Regras de uso e exemplos testados no manifest, nas docs e no MCP                |
| [0007](./0007-mcp-in-the-package/spec.md)                | mcp-in-the-package                | active | Servidor MCP e guias para IA dentro do pacote instalado                         |
| [0008](./0008-showcase-site/spec.md)                     | showcase-site                     | active | Site do baseline-ui: componentes ao vivo, fundamentos, IA e qualidade           |
| [0009](./0009-long-text-and-touch/spec.md)               | long-text-and-touch               | active | Texto longo a 320px e resposta ao toque, com teste para todo componente         |
| [0010](./0010-brand-themes/spec.md)                      | brand-themes                      | active | Arquivo de marca por produto, camadas CSS e cores de categoria                  |
| [0011](./0011-foundation-tokens/spec.md)                 | foundation-tokens                 | active | Tokens de movimento e tamanho, 44px no toque e `check-css`                      |
| [0012](./0012-prebuilt-package/spec.md)                  | prebuilt-package                  | active | Pacote pronto anexado a cada versão                                             |
| [0013](./0013-form-components/spec.md)                   | form-components                   | active | Select, Combobox, ToggleGroup, NumberField e Checkbox                           |
| [0014](./0014-screen-structures/spec.md)                 | screen-structures                 | active | Gaveta, balão, paginação, espera e lista vazia; moldura, título, seção e painel |
| [0015](./0015-image-gallery/spec.md)                     | image-gallery                     | active | Carrossel e visualizador de imagens                                             |
| [0016](./0016-two-languages/spec.md)                     | two-languages                     | active | Catálogo de textos, site em português e inglês, idioma dos textos prontos       |
| [0017](./0017-scroll-area/spec.md)                       | scroll-area                       | active | Barra de rolagem que flutua, com aviso; cantos do Laboratório pelos tokens      |
| [0018](./0018-table/spec.md)                             | table                             | active | Tabela com linha clicável, cartões em pouco espaço, espera, vazio e grupos      |
| [0019](./0019-usage-check/spec.md)                       | usage-check                       | active | Comando que reprova peça e visual inventados na tela do produto                 |
| [0020](./0020-option-list/spec.md)                       | option-list                       | active | Lista com uma opção por linha, para visões e filtros prontos                    |
| [0021](./0021-inline-button/spec.md)                     | inline-button                     | active | Botão no meio de uma frase, e borda no Drawer                                   |
| [0022](./0022-project-setup/spec.md)                     | project-setup                     | active | Comando que liga MCP, conferência e aviso de versão nova em cada produto        |
| [0023](./0023-chat/spec.md)                              | chat                              | active | Conversa entre duas pessoas, com o chat líquido aprovado na área de testes      |
| [0024](./0024-press/spec.md)                             | press                             | active | Clique que encolhe a peça como foto, sem redesenhar a letra                     |
| [0025](./0025-chat-time-links/spec.md)                   | chat-time-links                   | active | Hora, dia e link nas mensagens do Chat                                          |

Ordem de execução: 0001 → 0002 → 0003 → 0004 → 0005 → 0006 → 0007 → 0008 → 0009 → 0010 → 0011 → 0012 → 0013 → 0014 → 0015 → 0016 → 0017 → 0018 → 0019 → 0020 → 0021 → 0022 → 0023 → 0024 → 0025 — cada `spec.md`
explica o porquê da posição na fila na própria seção "Por que essa
ordem".

## Origem

As 5 primeiras specs vieram de um audit real (`ds-audit`, ferramenta
open-source da Southleft) rodado contra o baseline-ui em 2026-08-11 —
nota 70/100 (C), relatório completo em `audit/report.md` (não
versionado) — cruzado com achados próprios da sessão (hit-area do
Switch, `prefers-reduced-motion` sem teste, frase de posicionamento em
`docs/positioning.md` — 100% verdadeira desde que a spec 0002 fechou em
2026-08-12).
