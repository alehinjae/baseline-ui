# 0016 — two-languages — Plan

## Abordagem

- **Catálogo em TypeScript, uma área por arquivo** (ADR 0027). `textos(idioma)`
  devolve `t` (o texto), `m` (marca o elemento com `data-texto`) e `oculto` (para
  `aria-label`, `title` e meta). Uma chave que não existe quebra o build.
- **Texto que vem do manifest** guarda no site só a tradução e o texto de origem
  (`de`). Se o manifest mudar, o teste aponta a tradução velha.
- **Cada página vira um componente com `idioma`**, e `src/pages/x.astro` e
  `src/pages/en/x.astro` só o chamam.
- **Exemplos por dicionário**: um plugin do Vite troca os textos dos arquivos de
  `examples/` quando são importados com `?en`. O dicionário fica em
  `site/src/textos/exemplos.ts`, e um teste lista o texto que ficou sem tradução.
- **No pacote, um contexto pequeno** (ADR 0028): `LocaleProvider` só muda o padrão
  das props de texto. Sem provedor, tudo continua em português, como hoje.

## Verificação

`site/tests/textos.e2e.ts` passa por todas as páginas nos dois idiomas. Os testes
do pacote cobrem `LocaleProvider` em cada componente que tem texto pronto.

## Riscos / rollback

O pacote só ganha uma peça nova: sem `LocaleProvider`, nada muda para quem já usa.
No site, cada página continua funcionando em português se o inglês for retirado.
