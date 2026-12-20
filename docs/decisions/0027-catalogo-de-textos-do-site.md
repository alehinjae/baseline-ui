# 0027 — Catálogo de textos do site

Status: aceito | Data: 2026-12-20

## Contexto

O site vai ter português e inglês. Os textos ficavam espalhados: em cada página, no
manifest, em cada exemplo. Não dava para ver todos os botões juntos, conferir o tom nem
saber em quantas páginas uma palavra aparece. Traduzir seria caçar texto arquivo por
arquivo, e sobraria português na versão em inglês sem ninguém perceber.

## Decisão

Todo texto visível do site sai de um catálogo em `site/src/textos/`, com uma área por
parte do site: o cabeçalho, cada página, o rodapé.

- Cada texto tem uma chave, um tipo (título, botão, aviso...), o português e o inglês. O
  cenário diz quando ele aparece, se não é sempre.
- A página marca cada elemento com a chave (`data-texto`). A página Textos conta em quais
  páginas cada chave aparece, e o modo textos mostra a chave e o outro idioma na própria
  tela.
- O texto que já tem dono fora do site continua lá: o manifest, o CHANGELOG, as garantias.
  O site guarda só o inglês, achado pelo próprio texto em português. Se o português muda,
  a tradução deixa de ser achada, e o teste aponta.
- Os exemplos dos componentes são os mesmos arquivos nos dois idiomas. Em `/en/`, um
  plugin do Vite troca os textos pelo dicionário `exemplos.en.json`.
- Um teste passa por todas as páginas: nenhum texto visível fora do catálogo, e nenhum
  português em `/en/`.

## Alternativas rejeitadas

- **Biblioteca de tradução (i18next, Paraglide).** Resolve a troca de idioma, mas não
  tipo, cenário, contagem por página nem modo textos, que eram o motivo de juntar tudo.
- **Uma cópia de cada página por idioma.** Duas versões para manter em dia, e nenhuma
  visão do conjunto.
- **Traduzir dentro do manifest.** O manifest é o contrato do pacote, lido pelos agentes;
  o inglês do site não é parte dele.

## Consequências

- Um texto novo numa página precisa de uma entrada no catálogo, senão o build para.
- O português dos exemplos e das regras continua sendo a fonte; mudar um deles pede a
  tradução nova no mesmo PR.
- O endereço em inglês só ganha o prefixo `/en/`; os nomes das páginas continuam em
  português.
