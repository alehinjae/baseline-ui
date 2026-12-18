# 0011 — foundation-tokens

Status: active
Owner: alehinjae
Related: ADR 0011, ADR 0017

## Problema

Durações, alturas e ordem entre camadas estavam escritas direto no CSS dos
componentes. Uma marca não conseguia mudá-las, e "só tokens" era uma regra que
ninguém conferia. No toque, uma aba tinha 25px de altura e um botão pequeno, 27.

## Objetivos

- Tokens de movimento, altura de controle, ícone, largura, camada, altura de
  linha, espaços maiores, letras maiores e largura de tela.
- Todo botão, aba, campo, título de Accordion e Switch tem 44px no toque.
- Valor solto no CSS de um componente falha o build.

## Não-objetivos

- Novas animações, mola e entrada em sequência.
- Componentes que usem ícone, gaveta, aviso ou largura de página: vêm depois, e
  por isso alguns tokens ainda não têm uso.

## Critério de aceite

- `npm run check-css` reprova cada tipo de valor solto (`css-rules.test.mjs`).
- `site/tests/resistencia.e2e.ts` mede 44px em todo controle, nas duas marcas.
- Com mouse, nenhum componente muda mais de 3px.

## Por que essa ordem

Junto com a 0010: sem estes tokens, uma marca mudaria só cor e canto.
