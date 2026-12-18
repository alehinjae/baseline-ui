# 0010 — brand-themes

Status: active
Owner: alehinjae
Related: ADR 0018, ADR 0019

## Problema

Só existe um visual. Um produto com outra marca sobrescreve variáveis à mão, sem
checagem de contraste, e disputa especificidade com o CSS dos componentes.

## Objetivos

- Trocar de marca muda todos os componentes sem tocar em nenhum.
- Contraste baixo numa marca é recusado, no claro e no escuro.
- O CSS do produto vence o dos componentes sem seletor artificial.
- Cores de categoria sem significado próprio, no lugar de `purple` e `pink`.

## Não-objetivos

- Marca diferente num trecho da página.
- Material e efeitos (camadas 5 e 6 da visão).

## Critério de aceite

- O site troca para a marca fictícia, em claro e escuro, e passa no axe.
- Os casos de texto longo passam nas duas marcas.
- `npm run test:scripts` mostra cada erro de marca sendo recusado.
- `purple` e `pink` continuam com a mesma aparência.

## Por que essa ordem

Vem antes dos próximos componentes, para eles já nascerem testados em duas marcas.
