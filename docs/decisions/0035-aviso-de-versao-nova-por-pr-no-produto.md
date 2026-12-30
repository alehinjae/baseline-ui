# 0035 — Aviso de versão nova por PR, feito no próprio produto

Status: aceito | Data: 2026-12-24

## Contexto

Cada produto instala uma versão fixa do baseline-ui. Isso protege o que está no ar, mas
os produtos ficam para trás sem ninguém notar: de quatro conferidos, só um estava na
última versão. O pacote não está no registro do npm (ADR 0020), e a dependência é o
endereço de um `.tgz`. Não achamos esse caso na documentação do Dependabot.

## Decisão

1. O produto pergunta se há versão nova, uma vez por semana, num workflow dele. O
   baseline-ui não sabe quem o usa.
2. O aviso é um PR com a troca pronta, o que mudou e o resultado do `baseline-check`.
   **Uma pessoa junta.** Nada entra sozinho.
3. O workflow não usa segredo: só o token que o GitHub já dá a cada execução.
4. Quem instala e roda código do pacote não tem permissão de escrita. Quem escreve no
   repositório não roda código do produto nem do pacote.

## Alternativas rejeitadas

- **Atualizar sozinho.** Uma versão pode mudar o visual de um produto no ar sem ninguém
  ter olhado.
- **Renovate.** Exige um app de terceiros com escrita no código e nos workflows de cada
  produto.
- **Um workflow daqui, chamado pelos produtos.** Mudar este repositório mudaria o que
  roda em todos eles, sem PR neles. Preso a uma versão, precisaria do mesmo aviso.
- **Token próprio, para as verificações rodarem sem aprovação.** Seria um segredo com
  escrita guardado em cada produto, para poupar um clique.
- **O baseline-ui abrir os PRs.** Ele precisaria da lista de produtos e de acesso a
  todos, e este repositório é público.

## Consequências

- O dono liga, uma vez por repositório, a permissão para o Actions criar PR. Sem ela, o
  aviso chega como issue.
- As verificações do PR esperam alguém aprovar que rodem.
- Produto com cópia do pacote na própria pasta não recebe aviso.
