# 0024 — press — Plan

## Abordagem

- `src/press.css` tem a regra das quatro peças; saem as três cópias que havia.
- `src/press.ts` mede a peça na hora de apertar e grava a distância numa variável CSS.

## Decisões

- Foto com `will-change` sempre ligado e recuo com perspectiva → ADR 0037.

## Decisões menores

- **Medir ao apertar, e não ao aparecer.** A peça parada não custa nada, e a medida nunca
  fica velha quando a largura muda.
- **Sem JavaScript, vale a altura de um controle médio.**
- **A caixa do `Checkbox` não é medida**: tem sempre o mesmo tamanho.

## Verificação

Medido no Chrome, com zoom real de 100, 125, 150, 175 e 200%, comparando o botão apertado com
uma foto dele encolhida (0 é igual):

| Clique | Diferença média por ponto |
| ------ | ------------------------- |
| Antigo | 1,13 a 3,63               |
| Novo   | 0,28 a 0,73               |

Nos dois, o botão volta idêntico ao de antes. Numa página com 500 botões, a memória das
camadas foi de 9,6 para 17,9 MB, e rolar continuou em 60 quadros por segundo.

## Riscos / rollback

- Uma barra fixa do produto, sem `z-index`, pode passar por baixo dos botões → ADR 0037.
- Safari e Firefox não foram medidos.
- Voltar é trocar a regra de `press.css`.
