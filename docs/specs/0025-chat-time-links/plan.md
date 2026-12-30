# 0025 — chat-time-links — Plan

## Abordagem

- `view.ts` guarda `sentAt` em milissegundos e separa os grupos também por dia.
- `links.ts` divide o texto em trechos, sem gerar HTML.
- `LocaleProvider` ganha `chat.time` e `chat.day`, que um produto pode trocar.

## Decisões

- Hora dentro do balão, dia entre os grupos e link automático → ADR 0038.

## Decisões menores

- **A primeira passada usa UTC**, no servidor e no navegador. A hora local entra antes de
  aparecer na tela.
- **Mensagem sem data segue o dia da anterior**; data inválida conta como sem data.
- **A pontuação do fim da frase fica fora do link.**

## Riscos / rollback

- Dentro da frase, o link tem a altura da linha, abaixo dos 44px dos controles.
- `sentAt` é opcional: sem ele, só os endereços mudam.
