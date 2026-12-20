# 0028 — Idioma dos textos prontos por provedor

Status: aceito | Data: 2026-12-20

## Contexto

Alguns componentes escrevem texto sozinhos: "Fechar" no Drawer, "Carregando" no Spinner,
"Página 2 de 5" na Pagination. Eram 13 textos fixos em português. Cada um já podia ser
trocado por uma prop, mas um produto em inglês teria de lembrar de todas, em cada uso.

## Decisão

`LocaleProvider` com `locale="pt-BR"` ou `"en"`, em volta do produto, muda o padrão de
todos esses textos. `texts` troca só alguns, para outro idioma. A prop do componente
continua valendo por cima. Sem provedor, nada muda: português, como antes.

## Alternativas rejeitadas

- **Só as props.** Funciona, mas é fácil esquecer uma, e o leitor de tela anuncia o texto
  esquecido no idioma errado.
- **Ler o idioma do navegador ou do `lang` da página.** O produto pode estar num idioma e
  o navegador em outro; quem decide é o produto.
- **Uma biblioteca de tradução.** Uma dependência a mais para treze textos.

## Consequências

- Componente novo com texto próprio põe o texto em `LocaleProvider`, nos dois idiomas.
- O provedor não desenha nada, e por isso não tem CSS: a checagem do manifest passou a
  aceitar componente sem classe.
