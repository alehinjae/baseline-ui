# 0025 — O carrossel troca sem deslizar

Status: aceito | Data: 2026-12-18

## Contexto

Com botão, seta ou miniatura, o item atravessava a área inteira. Numa imagem do tamanho
da tela, esse movimento dá tontura em parte das pessoas, e a maioria delas não tem
`prefers-reduced-motion` ligado. A duração era a do navegador, e não a de um token.

## Decisão

Quando a troca vem de um controle, a posição muda de uma vez, e o item novo aparece por
cima do antigo, parado no lugar, em `duration.base`. Com o dedo ou a roda do mouse, o item
continua acompanhando o gesto: o movimento é da pessoa.

Completa a ADR 0024: a posição continua sendo a da rolagem do navegador.

## Alternativas rejeitadas

- **Deslizar mais rápido.** O trajeto continua do tamanho da tela, e a velocidade sobe.
- **Deslizar só um pouco, com esmaecimento.** Menos trajeto, mas ainda há deslocamento.
- **Uma opção para escolher.** O padrão seguro não pode depender de quem monta a tela.

## Consequências

- Com `prefers-reduced-motion`, a troca é imediata, sem esmaecer.
- Não há mais posição no meio do caminho para medir, e a conta da posição ficou menor.
