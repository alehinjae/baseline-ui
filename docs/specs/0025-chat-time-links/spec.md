# 0025 — chat-time-links

Status: active
Owner: alehinjae
Related: ADR 0038, ADR 0036, Spec 0023

## Problema

O `Chat` deixou de fora a hora das mensagens, e um endereço no texto não abre. Quem usa a
conversa como registro do que foi combinado não sabe quando cada coisa foi dita, e precisa
copiar o endereço à mão.

## Objetivos

- `sentAt` em cada mensagem: a hora aparece no balão, e o dia, quando muda.
- Endereço com `http://` ou `https://` no texto vira link.
- Quem não passa `sentAt` não vê diferença nenhuma.

## Não-objetivos

- “Visto”, imagem, prévia do link e texto formatado.
- Link em e-mail, telefone ou endereço sem `https://`.

## Critério de aceite

- Hora e dia no fuso de quem lê e no idioma do `LocaleProvider`.
- O HTML do servidor não depende do fuso dele.
- O contorno das mensagens seguidas continua um só, com hora e link dentro.
- Endereço longo não passa da tela a 320px, nas duas marcas.
- Contraste de 4,5:1 na hora, nos dois lados da conversa, no claro e no escuro.

## Por que essa ordem

É a primeira falta sentida no uso do `Chat`, lançado na 0.20.0.
