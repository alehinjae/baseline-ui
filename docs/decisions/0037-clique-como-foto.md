# 0037 — O clique encolhe a peça como uma foto

Status: aceito | Data: 2026-12-30

## Contexto

`scale(0.97)` fazia o navegador redesenhar a letra no tamanho menor. Ela mudava de forma
durante o clique. A porcentagem também pesava mais nas peças largas.

## Decisão

- **`will-change: transform` sempre ligado** nas peças que encolhem. O navegador guarda a peça
  como imagem e transforma só a imagem.
- **Recuo com perspectiva**: a peça se afasta 2px, e o ponto de vista fica mais longe quanto
  maior ela for. A altura encolhe até 2px, e a largura, até 6px. É a ideia do Spectrum, o
  design system da Adobe.
- **Igual em toda marca.** O valor é uma exceção registrada em `css-rules.mjs`, e não um token.

## Alternativas rejeitadas

- **Só a caixa recua, só o fundo muda, ou a peça desce.** Mantêm a letra igual, mas o dono
  preferiu ver a peça inteira responder junto.
- **Letra como foto e borda em pixels inteiros.** Pareciam dois movimentos.
- **Ligar `will-change` só ao apertar.** A suavização da letra mudaria na hora do clique.
- **Só CSS, sem medir.** O CSS não sabe a largura da própria peça para calcular a distância.

## Consequências

- Cada botão ocupa memória de vídeo, mesmo parado: cerca de 17 kB num botão comum.
- Cada uma dessas peças vira uma camada própria. Uma barra fixa do produto precisa de
  `z-index: var(--bl-layer-header)`, ou os botões passam por cima dela ao rolar.
- Em telas de 100%, a letra parada pode perder a suavização colorida do Windows.
