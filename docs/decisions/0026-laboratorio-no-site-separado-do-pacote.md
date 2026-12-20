# 0026 — Laboratório no site, separado do pacote

Status: aceito | Data: 2026-12-20

## Contexto

Uma ideia nova precisa ser vista em movimento, e num celular de verdade, antes de se decidir
se vira componente. No computador de quem desenvolve, só essa pessoa vê. No pacote, um
produto poderia usar algo que ainda vai mudar.

## Decisão

Protótipos ficam no site, em `/laboratorio/<categoria>/<slug>/`. Cada um tem uma entrada em
`site/src/lib/laboratorio.ts`, uma página em `site/src/pages/laboratorio/<categoria>/` e o
código em `site/src/laboratorio/`. O estado é um de três: testando, aprovado ou descartado.

- Cada página testa uma coisa só, com os dados de exemplo de que ela precisa. Uma parte que
  se decide sozinha, como a curva do chat, ganha a própria página.
- As categorias ficam no mesmo arquivo. A navegação lateral, a página da categoria e os testes
  do site saem dele; uma categoria nova nasce junto com o primeiro teste dela.
- `src/` nunca importa nada do laboratório, e o laboratório não entra no manifest nem no MCP.
- Um protótipo usa os componentes e os tokens do baseline-ui. Um valor solto é permitido,
  mas a página diz o que falta resolver antes de virar componente.
- O laboratório passa pelos mesmos testes do site: axe, claro e escuro, as duas marcas e 375 px.
- Aprovado, o experimento é refeito como componente, com as seis entregas do `AGENTS.md`.

## Alternativas rejeitadas

- **Componente marcado como experimental no pacote.** Um produto passaria a depender dele, e
  mudar ou apagar quebraria esse produto.
- **Só no `npm run dev`.** Não dá para abrir no celular nem mostrar para outra pessoa.
- **Outro site ou repositório.** Mais uma publicação para manter, e os protótipos deixariam de
  acompanhar os componentes e tokens atuais.

## Consequências

- O site é fechado, mas o código é público: uma ideia sigilosa não pode ir para o laboratório.
- Refazer na aprovação custa trabalho, e evita que código de teste chegue a um produto.
