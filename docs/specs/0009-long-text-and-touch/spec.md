# 0009 — long-text-and-touch

Status: active
Owner: alehinjae
Related: ADR 0017, [estudo do aiforui.dev](../../research/2026-12-aiforui.md)

## Problema

Numa tela de 320px, um e-mail longo ou muitas abas alargavam a página em Tabs,
Alert, Card, Text, Stack, Grid, Field e Progress, e o texto do Accordion ficava
cortado. No toque, os botões guardavam a aparência de cursor e pressionar não
mudava nada. Nenhum teste media isso.

## Objetivos

- Nenhum componente passa da tela nem do próprio espaço interno com texto longo.
- Todo controle responde ao ser pressionado, sem rastro depois do toque.
- Campo de texto com 16px em telas de toque.
- Componente novo sem essa verificação não passa no build.

## Não-objetivos

- Tokens de movimento e campo `why` nas regras: ficam para specs próprias.
- Verificador para as telas dos produtos.
- Espaço reservado para a mensagem de erro do Field.

## Critério de aceite

- `site/tests/resistencia.e2e.ts` falha com os componentes da 0.10.0 e passa
  com os corrigidos.
- `npm run check-manifest` falha quando falta o `.stress.tsx` de um componente.
- Os demais testes do projeto e do site continuam passando.

## Por que essa ordem

Vem antes dos próximos componentes, para eles já nascerem com a verificação, e
antes dos efeitos visuais, que somam estados a controles que precisam responder.
