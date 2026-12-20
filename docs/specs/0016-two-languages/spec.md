# 0016 — two-languages

Status: active
Owner: alehinjae
Related: ADR 0026, ADR 0027, ADR 0028

## Problema

O site só existe em português, e os textos ficam espalhados: em cada página, no
manifest, em cada exemplo e dentro de alguns componentes. Não há como ver todos de
uma vez, comparar o tom dos botões ou traduzir sem caçar texto arquivo por arquivo.
E um produto em inglês recebe "Fechar", "Carregando" e "Página 2 de 5" dos
próprios componentes.

## Objetivos

- Um catálogo de textos (`site/src/textos/`): cada texto visível do site tem uma
  chave, o tipo (título, botão, aviso...) e as versões em português e inglês.
- Todas as páginas do site em `/` e em `/en/`, com o mesmo endereço depois do
  prefixo. O link de idioma fica escondido até o mouse passar pelo cabeçalho.
- A página Textos lê o catálogo por página, por palavra e por tipo, e conta onde
  cada texto aparece. O modo textos marca os textos em qualquer página.
- Os exemplos dos componentes em inglês em `/en/`, a partir dos mesmos arquivos,
  por um dicionário. O código mostrado também.
- O pacote aceita o idioma dos próprios textos: `LocaleProvider` com `pt-BR` e `en`.
  A prop de cada componente continua valendo por cima.

## Não-objetivos

- Outros idiomas: a estrutura aceita, mas só pt e en entram agora.
- Endereços traduzidos (`/en/foundations/`): o prefixo basta para o leitor e para
  os buscadores.
- Escolher o idioma pelo navegador da pessoa: o site não redireciona ninguém.
- Traduzir as docs do repositório (`docs/`, `CHANGELOG.md`, `AGENTS.md`). A página
  Novidades em inglês tem a própria tradução no catálogo.

## Critério de aceite

- Em toda página do site, nenhum texto visível fica fora do catálogo
  (`site/tests/textos.e2e.ts`).
- Em `/en/`, nenhum texto do catálogo, dos exemplos ou dos componentes aparece
  em português.
- Um texto que muda em português sem a tradução acompanhar faz o teste falhar.
- Os exemplos em inglês têm uma entrada no dicionário para cada texto; texto novo
  sem tradução quebra o teste.
- `LocaleProvider` tem as 6 entregas do `AGENTS.md`, e cada texto pronto de cada
  componente sai em inglês com `locale="en"`.

## Por que essa ordem

Vem depois da 0015 porque precisa de todos os componentes que existem hoje: cada
um tem texto a traduzir. Fica antes de qualquer componente novo, para que ele já
nasça com os textos no catálogo.
