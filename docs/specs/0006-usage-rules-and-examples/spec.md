# 0006 — usage-rules-and-examples

Status: active
Owner: alehinjae
Related: ADR 0005 (manifest como ponte), ADR 0013 (exemplos como arquivos), spec 0003, spec 0005

## Problema

O manifest dizia o que cada componente **aceita** (variantes, partes,
estados, tokens), mas não **quando usar**, quando não usar, o que é
proibido, o que o teclado faz nem como fica o código. Uma pessoa ou um
agente de IA acertava a prop e errava o uso: link dentro de `Button`,
`Field.Error` que nunca aparece, `Progress` sem valor parecendo 100%.

O relatório State of AI in Design Systems (Kaelig Deloumeau-Prigent,
julho de 2026) aponta regras de uso, exemplos e validação como práticas
recorrentes entre os 21 sistemas estudados.

## Objetivos

- `usage` em cada um dos 14 componentes do manifest: finalidade, quando
  usar, quando não usar (com a alternativa), regras `must`/`should`,
  teclado e exemplos.
- `guide` nas variantes que carregam significado (Button, Progress, Card,
  Text, Alert).
- `notAvailable`: nomes comuns em outras bibliotecas que não existem aqui.
- Exemplos como arquivos reais em `examples/`, com tipos, lint e testes.
- Tudo disponível na documentação gerada e no MCP.

## Não-objetivos

- Não empacota o MCP, o `AGENTS.md` nem o `llms.txt` para consumidores.
- Não cria lint para produtos consumidores, skill nem testes com IA.
- Não cria a página do baseline-ui; ela lerá estes mesmos dados.

## Critério de aceite

- [x] `check-manifest` falha se faltar regra de uso, teclado em componente
      que recebe foco, alternativa inexistente, variante explicada pela
      metade, exemplo inexistente ou exemplo órfão.
- [x] Todo exemplo passa em `tsc` e ESLint, e renderiza sem violação de
      acessibilidade nem aviso no console (`src/examples.test.tsx`).
- [x] As regras de teclado de Dialog, Tabs, Accordion e Switch são testadas.
- [x] `docs/components/*.md` mostra as regras antes do contrato técnico.
- [x] `get_component` devolve regras e código dos exemplos;
      `list_components` devolve a finalidade de cada um.
- [ ] CI verde num PR real.

## Achados nos componentes

A sondagem achou cinco defeitos, corrigidos em seguida, ainda em
2026-12-18 (detalhes no `CHANGELOG.md`):

- `Progress` com `value={null}` aparecia como 100%.
- `className` nas partes do `Dialog` substituía a classe do baseline-ui.
- `Dialog.Popup` não tinha altura máxima nem rolagem.
- Não havia link com cara de botão → `ButtonLink` (ADR 0014).
- A parte que gira do `Spinner` sumia no `Button` `solid`.

## Por que essa ordem

Vem antes da página do baseline-ui: sem regras e exemplos, a página seria
só uma vitrine.
