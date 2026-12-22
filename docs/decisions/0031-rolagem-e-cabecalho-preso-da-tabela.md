# 0031 — Rolagem para o lado e cabeçalho preso na tabela

Status: proposto | Data: 2026-12-22

## Contexto

Uma tabela larga precisa rolar dentro da própria caixa, para a página não ganhar rolagem
lateral. Mas, no CSS, uma caixa que rola para um lado prende o `position: sticky` dentro
dela: o cabeçalho deixa de acompanhar a página, mesmo quando a tabela cabe.

## Decisão

A caixa só rola quando a tabela não cabe. Um `ResizeObserver` compara as duas e escreve
`data-bl-overflow`:

- `none`: a caixa não rola, e o cabeçalho preso acompanha a página;
- `scroll`: a caixa rola, recebe foco, `role="region"` e o nome da tabela. O cabeçalho
  sobe com a página, a não ser que o produto dê `max-height` à caixa: aí ele fica preso
  dentro dela, nas duas direções.

Antes de medir, a caixa rola: sem JavaScript, nada passa da tela. Trocar de um para o
outro não muda a posição de nada.

## Alternativas rejeitadas

- **Sempre rolar.** Só CSS, mas o cabeçalho preso nunca funcionaria na página.
- **Uma prop para escolher entre rolar e prender.** Quem usa teria de saber se a tabela
  cabe em cada tela.
- **Um cabeçalho copiado, fora da tabela.** Funciona nos dois casos, mas são duas tabelas
  para manter iguais, em largura e no leitor de tela.

## Consequências

- Com `overflow: hidden` em algum elemento em volta, o cabeçalho não acompanha a página.
  É assim com todo `sticky`.
- Embaixo de uma barra fixa, o produto define `--table-header-offset`.
