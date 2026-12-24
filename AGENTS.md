# AGENTS.md — convenções pra agente de IA

Este arquivo é o mapa pra qualquer agente (Claude, Cursor, Copilot...)
editando ou consumindo este repositório. Se você é um agente lendo isto
antes de qualquer mudança: comece por `docs/positioning.md` (o que o
projeto promete) e `docs/components/README.md` (o catálogo real, gerado
do manifest — não confie em memória de treino sobre o que existe aqui).

## Se você está CONSUMINDO o pacote (num projeto que instalou baseline-ui)

```tsx
import { Button, Dialog, Field, Switch /* ... */ } from 'baseline-ui'
import 'baseline-ui/styles.css' // uma vez, no layout raiz
```

Antes de usar um componente, leia `docs/components/<Nome>.md` (gerado) ou
chame `get_component` no MCP: quando usar, quando não usar, regras
obrigatórias, teclado e exemplos testados. Não adivinhe props a partir de
bibliotecas parecidas. Nomes que **não** existem aqui (Input, Modal,
Tooltip...) e o que usar no lugar estão em `docs/components/README.md`.
Nunca sobrescreva estilo com CSS/classes arbitrárias fora do que os
tokens (`var(--bl-*)`) permitem — quebra o contrato do design system. Para
mudar cor, letra, canto ou movimento do produto inteiro, use um arquivo de
marca: [docs/themes.md](./docs/themes.md).

O produto ainda não tem as regras ligadas? `npx baseline-init` mostra o que falta e
`--write` grava ([docs/setup.md](./docs/setup.md)).

**Antes de terminar qualquer mudança de tela, rode `npx baseline-check`**
([docs/check.md](./docs/check.md)). Se ele reprovar, troque pela peça que existe.
Se ela não existe, pare e pergunte à pessoa: não crie a peça no produto, não
acrescente exceção por conta própria e não apague a lista.

### Armadilhas reais já descobertas nesta base (não são intuitivas)

- **`Field` + validação nativa**: `valueMissing` (campo obrigatório vazio)
  só marca `data-invalid` se o campo já foi "sujo" pelo usuário (digitou
  e apagou) — um campo nunca tocado não dispara erro, de propósito (Base
  UI reduz ruído). `validationMode` default é `onSubmit`, não `onBlur`.
- **`Grid` com `className` de override**: se você passar
  `className="grid-cols-N ..."` pro `Grid`, o wrapper local do
  consumidor precisa bypassar o `data-bl-cols` do baseline-ui — o
  seletor de atributo tem especificidade maior que uma classe Tailwind
  solta e sempre vence, travando o grid num número fixo de colunas
  independente de breakpoint.
- **Regra de tag fora de camada vence os componentes**: `a { color: inherit }`
  solto no CSS do produto muda a cor do `ButtonLink`. Ponha regras de tag numa
  camada antes de `baseline` (ver ADR 0019).
- **`Switch` tem hit-area real de 44×44**, mas o trilho visual continua
  compacto (36×20) — não assuma que o tamanho visual = área clicável ao
  fazer layout ao redor dele (ver ADR 0010).
- **`Select` usa `Select.Label`, e `Combobox` usa `Field.Label`**: o campo do
  primeiro é um botão; o do segundo, uma caixa de texto (Spec 0013).
- **`PanelLayout narrow="hide"` tira o painel da página** quando falta espaço:
  ofereça o mesmo conteúdo num `Drawer` (ADR 0022).
- **Produto em inglês: `LocaleProvider locale="en"` na raiz.** Sem ele, os
  textos que os componentes escrevem sozinhos ("Fechar", "Carregando",
  "Página 2 de 5") saem em português (ADR 0028).
- **`ScrollArea` precisa de altura na caixa de fora** (`height` ou
  `max-height`), e `aria-label`/`role` vão para o elemento que rola (ADR 0029).
- **`Table.Row` com `onAction` precisa de um `Table.RowButton`**: o clique na linha
  é só um atalho; sem o botão, o teclado não chega à ação (ADR 0030).
- **Cabeçalho preso da `Table` some com `overflow: hidden` em volta**, e só
  acompanha a página enquanto a tabela cabe na largura (ADR 0031).
- **`Stack` em linha com nome, e-mail ou link precisa de `wrap`**: sem
  ele, uma palavra maior que a tela alarga a página (ver ADR 0017).

## Consultando via MCP

O pacote já traz o servidor MCP pronto, em `dist/mcp.js`, sem nada a mais
para instalar. [Como conectar](./mcp-server/README.md). Tools:
`list_components`, `get_component(name)`, `get_tokens()` e
`get_guarantees(component?)` — a última expõe garantias de acessibilidade
verificadas (não aspiracionais), citando o ADR/script que comprova cada uma.
O servidor descreve a versão instalada no projeto.

## Se você está EDITANDO este repositório

Componente novo = 6 entregas, todas cobradas automaticamente pelo build
ou pela suíte de testes:

1. `src/components/<Nome>/<Nome>.tsx` — TSX
2. `src/components/<Nome>/<Nome>.css` — só `var(--bl-*)`. `check-css` falha o
   build com cor, px ou duração solta. Altura de controle vem de
   `size.control-*`: no toque, ela vira 44px sozinha
3. Entrada em `baseline.manifest.json` — `check-manifest.mjs` falha o
   build se divergir do que `src/index.ts` exporta
4. `src/components/<Nome>/<Nome>.test.tsx` — comportamento + variantes +
   zero violação de acessibilidade (`jest-axe`)
5. `usage` no manifest + ao menos um `examples/<Nome>/<caso>.tsx` —
   quando usar, quando não usar, regras, teclado e exemplo (ADR 0013).
   Confira o comportamento real antes de escrever a regra
6. `src/components/<Nome>/<Nome>.stress.tsx` — o componente com
   `LONG_WORD` (dado de uma pessoa) ou `LONG_PHRASE` (rótulo nosso), de
   `src/test/long-content.ts` (ADR 0017)

Depois disso, `npm run docs` regenera a documentação automaticamente —
nunca edite `docs/components/*.md` à mão, é sobrescrito no próximo build.

### Neutro para qualquer produto

- Nada aqui cita um produto ou o negócio dele: nem código, nem exemplo. Se uma
  ideia só serve a um produto, ela mora nele.
- Só muda a aparência? É marca, e não componente nem variante nova.
- Muda o conteúdo? Aceite `children`, e não uma opção por produto.
- Os testes passam pela marca fictícia (`examples/theme/feira.theme.json`). Se
  ela exigir mudar o componente, ele não está neutro (ADR 0018).

### Textos do site

Todo texto visível do site sai de `site/src/textos/`, em português e inglês
(ADR 0027). Texto novo numa página pede uma entrada no catálogo; mudar uma
regra do manifest ou um exemplo pede a tradução nova em `manifest.en.json` ou
`exemplos.en.json`. `site/tests/textos.e2e.ts` aponta o que faltar.

### Ideia ainda em teste

Protótipo mora no Laboratório do site, e nunca em `src/`: nenhum produto pode
depender do que ainda vai mudar. Aprovado, é refeito com as 6 entregas (ADR 0026).

### Texto longo e toque

Cada regra tem um motivo; use-o para decidir nos casos que ela não previu.
Os testes ficam em `site/tests/resistencia.e2e.ts` e passam por todos os
componentes do manifest, numa tela de 320px. Para ver um caso, rode
`npm run dev` em `site/` e abra `/casos/<nome>/`.

- **Nada passa da tela nem da própria caixa.** Nome, e-mail e link vêm de
  quem usa o produto, e não dá para prever o tamanho. `src/long-text.css` já
  quebra palavra longa em todo `bl-*`.
- **Não use `overflow-wrap: anywhere` num item que divide a linha com
  outros.** Um texto comprido espremeria o curto até quebrar letra por letra.
- **`:hover` só dentro de `@media (hover: hover) and (pointer: fine)`.** No
  toque, o navegador deixa o `:hover` ligado depois que o dedo sai, e o
  controle parece preso.
- **Todo controle tem `:active`, diferente do `:hover`.** No toque não existe
  cursor: essa é a única confirmação antes de a ação acontecer.
- **Todo controle tem 44px ou mais no toque.** O dedo cobre o alvo, e um alvo
  menor faz a pessoa acertar o vizinho.
- **Campo de texto tem 16px ou mais em `@media (pointer: coarse)`.** Abaixo
  disso, o iPhone amplia a página quando o campo recebe foco.
- **Erro novo vira caso novo.** Ao corrigir uma falha desse tipo, inclua no
  `.stress.tsx` o conteúdo que a causou e veja o teste falhar antes da correção.

### Antes de abrir PR

```bash
npm run build          # tokens → contraste → manifest → CSS → docs → tsup → MCP
npm run test
npm run test:scripts   # marca e regras de CSS
npm run test:mcp       # tools do servidor MCP
npm run check-package  # empacota e usa o resultado fora do repositório
npm run lint
npm run format:check
cd site && npm run build && npm run test  # navegador real
```

Todos rodam no CI (`.github/workflows/ci.yml`) e bloqueiam o
merge se falharem.

### Quando algo é uma "spec" vs uma "ADR"

- **Spec** (`docs/specs/`) — uma iniciativa transversal com critério de
  aceite, ainda por fazer ou em andamento.
- **ADR** (`docs/decisions/`) — uma decisão já tomada, com alternativas
  rejeitadas, permanente. Uma spec só vira ADR se o `plan.md` dela tiver
  um trade-off real considerado — adoção de ferramental padrão sem
  alternativa séria não gera ADR.

Ver `docs/specs/README.md` e `CONTRIBUTING.md` pro processo completo.
