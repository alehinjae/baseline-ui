# Changelog

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).
Como o pacote é instalado via `github:alehinjae/baseline-ui` (sem registro
npm), a "versão" aqui é a de `package.json`/`baseline.manifest.json` — para
fixar uma exata, use a tag (`npm install github:alehinjae/baseline-ui#v0.19.0`)
ou, nas versões sem tag, o commit (`#<sha>`).

## [Não lançado]

## [0.22.0] — 2026-12-30

### Adicionado

- **Spec 0025 (chat-time-links)**: `Chat` mostra a hora de cada mensagem e o dia, com `sentAt`,
  e o endereço no texto vira link (ADR 0038).

### Atenção ao atualizar

- No `Chat`, endereços com `http://` ou `https://` passam a ser links, mesmo sem `sentAt`.

## [0.21.0] — 2026-12-30

### Mudou

- **Spec 0024 (press)**: `Button`, `ButtonLink`, `Tabs` e `Checkbox` encolhem no clique como
  uma foto, sem redesenhar a letra. O recuo é parecido em qualquer tamanho (ADR 0037).

### Atenção ao atualizar

- Uma barra fixa do produto precisa de `z-index: var(--bl-layer-header)`: sem ele, os botões
  podem passar por cima dela ao rolar.

## [0.20.0] — 2026-12-30

### Adicionado

- **Spec 0023 (chat)**: `Chat`, uma conversa entre duas pessoas com campo de escrever.
  Mensagens seguidas da mesma pessoa se juntam, a enviada sai do campo como uma gota, e a
  resposta ocupa o lugar de quem digitava (ADR 0036).
- O laboratório do site não tem mais nenhum teste em aberto: chat, canto e curva foram
  aprovados.

## [0.19.0] — 2026-12-24

### Adicionado

- **Spec 0022 (project-setup)**: comando `baseline-init`, que liga num produto a consulta
  para IA, as regras no `AGENTS.md`, a conferência da tela e o aviso de versão nova. O
  aviso chega como PR, e quem junta é uma pessoa. Como usar em `docs/setup.md` (ADR 0035).
- `baseline-check` aceita mais de uma pasta, com uma lista de exceções só.

## [0.18.0] — 2026-12-23

### Adicionado

- **Spec 0021 (inline-button)**: `InlineButton`, um botão com cara de texto para o
  meio de uma frase, como a fonte de um dado (ADR 0034).

### Mudou

- `Drawer` ganha a mesma borda do `Dialog` e do `Popover`. No modo escuro, ele se
  misturava com a página atrás.

## [0.17.0] — 2026-12-23

### Adicionado

- **Spec 0020 (option-list)**: `OptionList`, uma lista com uma opção por linha que
  mostra qual está valendo, para visões e filtros prontos (ADR 0033).

## [0.16.0] — 2026-12-23

### Adicionado

- **Spec 0019 (usage-check)**: comando `baseline-check`, para o produto que usa o
  pacote. Reprova peça feita à mão onde já existe componente, estilo por cima de
  componente e visual inventado. O que já existia entra numa lista que só diminui.
  Como ligar em `docs/check.md` (ADR 0032).

## [0.15.0] — 2026-12-22

### Adicionado

- **Spec 0018 (table)**: `Table`, uma tabela em que a linha pode abrir algo, virar
  cartão com pouco espaço, mostrar a espera e a lista vazia, e formar grupos. O
  clique vale na linha toda, e o teclado usa um botão de verdade (ADR 0030).
- `Table` com `stickyHeader`: o cabeçalho acompanha a página enquanto a tabela cabe;
  quando não cabe, ela rola para o lado dentro da própria caixa (ADR 0031).

## [0.14.0] — 2026-12-20

### Adicionado

- **Spec 0016 (two-languages)**: `LocaleProvider`, que muda o idioma dos textos que
  os componentes escrevem sozinhos, como "Fechar", "Carregando" e "Página 2 de 5".
  Vem com português e inglês; a prop de cada componente continua valendo por cima
  (ADR 0028).
- **Spec 0017 (scroll-area)**: `ScrollArea`, uma área que rola com a barra
  flutuando por cima, sem tomar largura do conteúdo. Quando o conteúdo passa a não
  caber, a barra aparece por um instante (ADR 0029).
- Tokens `size.scrollbar`, `size.scrollbar-thumb`, `size.scrollbar-thumb-hover` e
  `duration.slower`.

### Mudou

- `Pagination` aceita `aria-label`; antes, o nome "Paginação" era fixo.
- `Pagination`: um rótulo com palavra longa, como pode vir de uma tradução, quebra
  dentro do botão em vez de passar da tela.
- Regras de uso: `Field` indica `Select` para lista fechada, e `Progress` pede o
  texto no idioma da página.

## [0.13.1] — 2026-12-18

### Mudou

- `Carousel` e `ImageViewer`: com botão, seta ou miniatura, o item novo aparece no
  lugar do antigo, sem atravessar a tela, que dava tontura (ADR 0025). Com o dedo,
  continua acompanhando o gesto.

## [0.13.0] — 2026-12-18

### Adicionado

- **Spec 0013 (form-components)**: `Select`, `Combobox`, `ToggleGroup`,
  `NumberField` e `Checkbox`. As partes que sempre vêm juntas ficam dentro da
  peça, e por isso há menos o que montar (ADR 0021).
- **Spec 0014 (screen-structures)**: `Drawer`, `Popover`, `Chip`, `Skeleton`,
  `Pagination` e `EmptyState`; e as estruturas `AppShell`, `PageHeader`,
  `Section` e `PanelLayout`.
- **Spec 0015 (image-gallery)**: `Carousel`, para passar itens com botão, dedo ou
  teclado, e `ImageViewer`, que abre imagens grandes por cima da página.
- Token `font.heading`: a marca pode ter uma letra só para títulos.

### Mudou

- O pacote tem um arquivo por componente: o produto só carrega o que usa. Só com
  `Button`, são 3,1 KB em vez de 96 KB, sem contar o React (ADR 0023). Nada muda
  no jeito de importar.

## [0.12.0] — 2026-12-18

### Adicionado

- **Spec 0010 (brand-themes)**: cada produto pode ter um arquivo de marca, com
  cores, letra, cantos, alturas e movimento. O comando `baseline-theme` gera o
  CSS e recusa contraste baixo. Como fazer em `docs/themes.md` (ADR 0018).
- Seis cores de categoria, `category-1` a `category-6`, no `Badge` e nos tokens.
- **Spec 0011 (foundation-tokens)**: tokens de movimento, altura de controle,
  ícone, largura, camada, altura de linha e largura de tela, além de espaços e
  letras maiores.
- `npm run check-css`: valor solto no CSS de um componente falha o build.
- **Spec 0012 (prebuilt-package)**: cada versão traz o pacote pronto anexado, e a
  instalação por ele não roda scripts (ADR 0020).
- O site troca de marca, e os testes em navegador passam pelas duas.

### Mudou

- **Atenção ao atualizar:** os estilos ficam em camadas CSS (ADR 0019). O CSS do
  produto fora de camada sempre vence. Regras de tag soltas, como
  `a { color: inherit }`, precisam ir para uma camada antes de `baseline`.
- **Com Tailwind**, declare a ordem das camadas: veja `docs/themes.md`.
- Em tela de toque, botão, aba, campo e título de Accordion têm 44px de altura.
- Com mouse, a aba passa de 25 para 28px; botão pequeno e Accordion, 1px.
- `Dialog` fica acima de cabeçalhos e gavetas que usem os tokens `layer.*`.

### Obsoleto

- `purple` e `pink`, no `Badge` e nos tokens, viraram `category-1` e
  `category-2`. Os nomes antigos funcionam até a 1.0.

### Corrigido

- `Switch` ao lado de um texto comprido encolhia e perdia área de toque.

## [0.11.0] — 2026-12-18

### Adicionado

- **Spec 0009 (long-text-and-touch)**: todo componente tem um caso de texto
  longo (`<Nome>.stress.tsx`), medido em navegador real numa tela de 320px.
  `check-manifest` recusa componente sem esse caso (ADR 0017).
- Button, ButtonLink, Tabs, Accordion, Switch e Card `interactive` mudam de
  aparência ao serem pressionados.
- Quatro garantias novas: nome, papel e estado; texto longo; resposta ao
  toque; e letra do campo.

### Mudou

- `Tabs.List` rola por dentro quando as abas não cabem, em vez de alargar a
  página.
- `Badge` não é mais espremida ao lado de um texto comprido.
- `Field.Control` tem 16px em telas de toque; com mouse, continua com 14px.
- A aparência de cursor em cima só vale onde existe cursor.
- `get_guarantees`, no MCP, diz o título de cada garantia (`title`) e onde ela
  é verificada (`check`: `build` ou `browser`).

### Corrigido

- Palavra longa, como um e-mail, quebra de linha em vez de passar da tela.
  `Stack` em linha precisa de `wrap` para isso; Button e Badge ficam de fora.
- `Accordion`: uma palavra longa ficava cortada no título e no painel.
- `Dialog.Actions`: os botões descem de linha quando não cabem.

## [0.10.0] — 2026-12-18

### Adicionado

- **Spec 0006 (usage-rules-and-examples)**: cada componente do manifest
  ganha `usage` — quando usar, quando não usar, regras `must`/`should`,
  teclado e exemplos — e as variantes com significado ganham `guide`.
- `examples/`: 24 exemplos em código, com tipos, lint, teste de
  acessibilidade e de comportamento (ADR 0013). Vão no pacote.
- `notAvailable` no manifest: nomes comuns em outras bibliotecas que não
  existem aqui, com a alternativa.
- `check-manifest` cobra regras e exemplos no build; as docs geradas e o
  MCP (`list_components`, `get_component`) passam a mostrá-los.
- `ButtonLink`: link de verdade com as variantes e os tamanhos do Button;
  `render` aceita o link do roteador (ADR 0014).
- **Spec 0007 (mcp-in-the-package)**: o servidor MCP vai pronto no pacote,
  em `dist/mcp.js`, num arquivo só e sem dependências a instalar
  (ADR 0015). Também vão `AGENTS.md`, `llms.txt`, `docs/` e este arquivo.
- O MCP informa a versão instalada e orienta o agente ao conectar.
- `npm run check-package`: empacota e usa o resultado fora do repositório.

### Mudou

- `mcp-server/` deixa de ser um subpacote: um `npm install` na raiz basta.
  O servidor agora é configurado por `node_modules/baseline-ui/dist/mcp.js`;
  o caminho ensinado antes nunca chegou a existir no pacote instalado.

### Corrigido

- `Progress` com `value={null}` aparecia como 100%. Agora um trecho passa
  pela barra; com `prefers-reduced-motion`, fica parado no centro.
- `Dialog`: `className` em `Backdrop`, `Popup`, `Title` e `Description`
  substituía o estilo do baseline-ui; agora soma. Nessas partes ele passa a
  aceitar só texto, como nos demais componentes, e não mais função.
- `Dialog.Popup` mais alto que a tela rola por dentro, e o foco começa no
  próprio Popup para a leitura partir do título. `initialFocus` continua
  valendo quando informado.
- `Dialog.Popup` usa `box-sizing: border-box`: sem um reset de CSS no
  produto, ele passava dos 420px e saía da tela no celular.
- `Spinner` dentro de `Button` segue a cor do texto: no `solid`, a parte
  que gira sumia.
- O build falha se `package.json` e `baseline.manifest.json` tiverem
  versões diferentes.
- O teste de foco do Dialog, que falhava de vez em quando, espera o quadro
  em que o Base UI move o foco.

## [0.9.0] — 2026-08-22

### Adicionado

- **Spec 0005 (baseline-ui-mcp)**: servidor MCP próprio em
  `mcp-server/` (subpacote separado — ADR 0012), expondo
  `baseline.manifest.json`, `tokens/*.json` e `docs/guarantees.json`
  como 4 tools: `list_components`, `get_component(name)`,
  `get_tokens()`, `get_guarantees(component?)`.
- `docs/guarantees.json` — garantias de acessibilidade verificadas
  (foco, contraste, motion, área de toque do Switch), cada uma citando
  o ADR/script que a comprova.
- `scripts/token-source.mjs` — heurística de origem de token, extraída
  de `generate-docs.mjs` pra ser reaproveitada pelo MCP.
- `docs/decisions/0012-mcp-server-como-subpacote-separado.md` — por que
  o MCP não entra nas dependências do pacote principal.
- CI: novo job `mcp-server` (`.github/workflows/ci.yml`) rodando os
  testes e o smoke-test do subpacote.

### Resultado mensurável

- `mcp-server/tools/*.test.mjs`: 9/9 passando, contra os dados reais do
  repositório (não mocks). `mcp-server/smoke-test.mjs`: protocolo MCP
  real via stdio (SDK `Client`↔`Server`), as 4 tools respondem
  corretamente — `get_guarantees("Switch")` confirma a área de toque
  real de 44×44 (ADR 0010), prova de que o servidor expõe estado
  verificado, não aspiracional.

## [0.8.0] — 2026-08-22

### Adicionado

- **Spec 0004 (token-and-type-contract-hygiene)**: tipos `*Props`
  nomeados e exportados para os 5 componentes que ainda inlineavam o
  tipo (`Accordion`, `Dialog`, `Field`, `Switch`, `Tabs`) — ex.:
  `SwitchRootProps`, `DialogPopupProps`, importáveis diretamente.
- Tokens novos `--bl-focus-ring-width` (2px) e `--bl-focus-ring-offset`
  (2px), extraídos do anel de foco idêntico em 5 componentes; refletidos
  em `baseline.manifest.json`.
- `docs/decisions/0011-triagem-hardcode-e-duplicatas-de-token.md` — ADR
  com a varredura real de valores hardcoded em `src/**/*.{css,tsx}`
  (25 ocorrências reais, não os 93 inflados pelo audit contando
  `docs/*.md`), triagem individual, e a decisão de não consolidar os 4
  pares de tokens "duplicados" (falsos positivos: coincidência numérica
  entre escalas independentes ou alias semântico intencional).

### Corrigido

- `Dialog.css`: margem de viewport `32px` solta → `var(--bl-space-6)`
  (mesmo valor, agora rastreável à escala de espaçamento).

### Verificado

- Union types: auditados os 14 componentes, nenhuma prop de variante
  usa `string` aberta — já 100% union type restrito, sem mudança de
  código necessária.

## [0.7.0] — 2026-08-21

### Adicionado

- **Spec 0003 (generated-documentation)**: `scripts/generate-docs.mjs`
  gera `docs/components/*.md` (14 páginas + índice) a partir de
  `baseline.manifest.json` — zero arquivo mantido à mão, formatado
  via Prettier programaticamente. `npm run docs`, encadeado em
  `npm run build`.
- `AGENTS.md` — convenções pra agente de IA, incluindo 3 armadilhas
  reais descobertas na sessão (Field/valueMissing, Grid/especificidade
  CSS, Switch/hit-area).
- `llms.txt` — pontos de entrada curados.
- `CONTRIBUTING.md` — processo de contribuição, quando abrir spec vs
  ADR.
- `docs/README.md` — índice geral da documentação.

### Resultado mensurável

- `ds-audit` (Southleft): **70/100 (C) → 81/100 (B)**. Documentation
  75→85, AI Readiness 43→61, Accessibility 53→88, Tooling 62→79.

## [0.6.0] — 2026-08-12

### Adicionado

- Estrutura spec-driven (`docs/specs/`) pra iniciativas transversais,
  separada de `docs/roadmap.md` e `docs/decisions/`. 5 specs criadas a
  partir de um audit real (`ds-audit` da Southleft, 70/100).
- **Spec 0001 (tooling-foundation)**: ESLint (flat config,
  `eslint-plugin-jsx-a11y`), Prettier, Husky + lint-staged, GitHub
  Actions CI (`build`/`typecheck`/`test`/`lint`/`format:check` em todo
  push/PR).
- **Spec 0002 (accessibility-contract-completion)**: `Switch`
  redimensionado — área de toque real 44×44 (AAA/Apple HIG), trilho
  visual mantém 36×20 via pseudo-elemento (ADR 0010, estende ADR 0008).
  Teste estrutural de regressão pra `prefers-reduced-motion`
  (`src/reduced-motion.test.ts`).
- `docs/positioning.md` — frase de posicionamento do projeto, 100%
  verdadeira desde o fechamento da spec 0002.
- ADR 0009 (Base UI mantido sobre Radix Primitives e vendorização) e
  ADR 0010 (Switch 44×44).

### Corrigido

- Área de toque do `Switch`, medida em 20px de altura desde a v0.5.0
  (abaixo do piso WCAG 2.2 AA) — agora 44×44.

## [0.5.0] — 2026-08-11

### Adicionado

- `src/reduced-motion.css`: toda transição/animação de qualquer componente
  agora respeita `prefers-reduced-motion` (WCAG 2.3.3), via regra catch-all
  `[class*="bl-"]` — não exige tratamento manual em componentes novos.
- [ADR 0008](./docs/decisions/0008-papel-estado-expressao.md): hierarquia
  **papel > estado > expressão** formalizada como princípio do projeto,
  importada da tese de contratos verificáveis do
  `liquid-interface-design-system` (pesquisa própria do usuário). Mapeia
  Base UI = papel/estado, tokens+CSS = expressão — o que já era verdade,
  agora com vocabulário e regra de precedência explícitas.

### Encontrado, não corrigido

- Área de toque do `Switch` medida em 20px de altura — abaixo do piso
  WCAG 2.2 AA (24×24, SC 2.5.8). Redimensionar é decisão visual, registrada
  como pendência em `docs/roadmap.md`, aguardando decisão do usuário sobre
  o limiar (24×24 AA vs. 44×44 AAA/Apple HIG).

## [0.4.0] — 2026-07-14

### Adicionado

- Suporte a tema manual via atributo `data-bl-theme="light"|"dark"` no
  `<html>`/`:root` — sem o atributo, o tema continua seguindo
  `prefers-color-scheme` como antes. Permite um toggle de tema no app
  consumidor sem depender só da preferência do sistema.
- Suíte de testes automatizados (Vitest + Testing Library + jest-axe):
  58 testes cobrindo os 14 componentes, 100% de cobertura de statements/
  branches/funções em `src/components/`. Todo componente novo passa a
  precisar de testes (comportamento + variantes + zero violações de
  acessibilidade via axe-core) além de TSX + CSS + manifest.
- `npm run test` e `npm run test:coverage`.

### Notas

- `data-bl-theme` havia sido implementado antes desta entrada (commit
  `f905971`) sem bump de versão — registrado aqui retroativamente.

## [0.3.0] — 2026-07-12 — Fase 2: cobertura total

### Adicionado

- 10 componentes novos: `Tabs`, `Accordion`, `Progress` (sobre o Base UI);
  `Card`, `Text`, `Badge`, `Alert`, `Spinner`, `Stack`, `Grid` (puros,
  tokens + CSS, sem motor headless).
- Matizes de status nos tokens (`info`/`success`/`warning`/`danger-soft`
  - `purple`/`pink` decorativos) para Alert/Badge/Progress.
- Ver [ADR 0007](./docs/decisions/0007-fase-2-cobertura-total.md).

## [0.2.0] — 2026-07-11 — Tema white

### Adicionado

- `scripts/check-contrast.mjs`: contraste WCAG AA (4.5:1 texto, 3:1
  não-textual) verificado em todo build, nos dois modos.
- Token `color.border-strong` para bordas que identificam controle
  (input, botão outline, trilho do switch).

### Corrigido

- `danger-text` no modo escuro tinha 2.77:1 de contraste (reprovado);
  corrigido para 7.19:1.
- Ver [ADR 0006](./docs/decisions/0006-tema-white-contraste-verificado.md).

## [0.1.0] — 2026-07-11 — Fase 1: fundação

### Adicionado

- Tokens migrados para formato W3C Design Tokens em `tokens/*.json`
  (primitivos + semânticos light/dark), `src/tokens.css` gerado
  (`npm run tokens`).
- `baseline.manifest.json` — contrato legível por máquina dos componentes,
  validado contra `src/` no build (`check-manifest`).
- Componentes `Field` e `Switch`.
- Ver [ADR 0004](./docs/decisions/0004-tokens-w3c-como-fonte-unica.md) e
  [ADR 0005](./docs/decisions/0005-manifest-como-ponte-para-figma.md).

## [0.0.1] — 2026-07-10 — Estrutura inicial

### Adicionado

- Projeto de estudo sobre o Base UI. Componentes `Button` e `Dialog`.
- ADRs 0001–0003 documentando as decisões de fundação (por que Base UI,
  padrão Root/Parts + render prop, estado via data-attributes).
