# 0018 — Marca por arquivo, compilada no produto

Status: aceito | Data: 2026-12-18

## Contexto

O baseline-ui tinha um visual só, em claro e escuro. Um produto que quisesse
outra cor sobrescrevia variáveis à mão, sem a checagem de contraste. Duas cores,
`purple` e `pink`, tinham nascido para as categorias de um produto específico.

## Decisão

1. Cada produto guarda um **arquivo de marca**, no mesmo formato dos tokens. O
   comando `baseline-theme`, que vem no pacote, confere e gera o CSS.
2. A marca muda só o que é líquido. Foco, camadas e alvo de toque são recusados.
3. O contraste da marca passa pelos mesmos pares dos tokens padrão.
4. `purple` e `pink` viram `category-1` e `category-2`, numa série de seis sem
   significado próprio. Os nomes antigos valem até a 1.0.
5. O repositório mantém uma marca fictícia, a Feira, bem diferente da padrão. Os
   testes em navegador passam por ela. Se ela exigir mudar um componente, o
   componente não está neutro.

## Alternativas rejeitadas

- **Temas dos produtos aqui dentro.** Cada ajuste de cor exigiria uma versão
  nova, e o repositório, que é público, conheceria os produtos.
- **Só documentar quais variáveis sobrescrever.** Ninguém conferiria contraste,
  nem perceberia um token que falta no escuro.
- **Tema em JavaScript, por provider.** Exigiria React para pintar a página e
  piscaria antes de carregar.

## Consequências

- Mudança de cor de um produto não passa por este repositório.
- Trocar de marca com a página aberta exige `attribute: true` no compilador,
  usado hoje só pelo site. A marca vale na página inteira, não num trecho dela.
