# 0008 — showcase-site

Status: active
Owner: alehinjae
Related: ADR 0016 (site), ADR 0013 (dados que ele lê), specs 0006 e 0007, `docs/roadmap.md` fase 4

## Problema

Não há um lugar para ver o baseline-ui inteiro. O catálogo existe em
Markdown, sem nada visual, e a demo é um HTML solto que não acompanha os
componentes. Para avaliar um ajuste de visual, é preciso abrir um produto.

## Objetivos

- **Visão:** o manifesto do projeto, escrito com o dono: o que é fixo e o que
  é livre, as camadas (comportamento, estado, tokens, movimento, material e
  efeitos) e o papel da IA. Cada camada informa se está pronta, parcial
  ou se ainda é ideia.
- **Componentes:** uma tela com todos, ao vivo, e uma página para cada um
  com exemplos funcionando, código para copiar, quando usar, regras,
  teclado e props.
- **Fundamentos:** cores com o contraste medido, espaço, tipografia, raio e
  sombra, direto dos tokens.
- **Usar com IA:** como conectar o MCP.
- **Qualidade:** cada garantia, onde é verificada e o que ainda é manual.
- **Novidades:** o changelog.
- Claro e escuro em todas as páginas, e uso confortável no celular.
- Nada copiado à mão: componente novo no manifest aparece sozinho.

## Não-objetivos

- Trocar de marca, montar telas com IA e variação visual (as fases seguintes).
- Editor de props ao vivo, busca, versões antigas e tradução.
- Nomes ou dados de produtos que usam o baseline-ui: o repositório é público.

## Critério de aceite

- [ ] Todos os componentes e exemplos do manifest aparecem, sem lista à mão.
- [ ] O build do site falha se um exemplo quebrar.
- [ ] Num navegador real, nos dois temas: nenhuma violação do axe e nenhuma
      rolagem lateral em 375 px.
- [ ] O pacote instalado pelos produtos não ganha arquivo nem dependência.
- [ ] Publicado, com atualização automática a cada mudança na `main`.

## Por que essa ordem

Depende das regras e exemplos (0006) e da instrução do MCP (0007). Vem antes
das marcas e do laboratório, que precisam de um lugar para aparecer.
