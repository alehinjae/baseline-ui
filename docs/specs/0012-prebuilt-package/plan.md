# 0012 — prebuilt-package — Plan

## Abordagem

`.github/workflows/release.yml` roda quando uma etiqueta `v*` é criada: confere a
versão, testa, empacota e anexa o arquivo à versão no GitHub.

## Decisões

→ ADR 0020

## Verificação

`npm run check-package` confere, em todo PR, que os componentes, o CSS e o
comando de marca funcionam a partir do pacote. O envio em si só roda na etiqueta.

## Riscos / rollback

Se o envio falhar, a instalação por etiqueta continua funcionando.
