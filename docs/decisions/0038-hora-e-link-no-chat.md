# 0038 — Chat: a hora fica no balão, e o endereço vira link sozinho

Status: aceito | Data: 2026-12-30

## Contexto

O ADR 0036 deixou o `Chat` só com texto. Faltavam a hora de cada mensagem e abrir um endereço.

## Decisão

- **A hora vai dentro do balão**, no fim do texto, em toda mensagem que tem `sentAt`.
- **O dia aparece entre as mensagens, quando muda.** Ele separa os grupos: a primeira do dia
  começa um contorno novo.
- **Endereço com `http://` ou `https://` vira link sozinho**, em outra aba e sem dizer de onde
  a pessoa veio. O texto continua sendo texto: nada dele vira HTML.
- **O componente escreve a data**, no fuso de quem lê e no idioma do `LocaleProvider`.

## Alternativas rejeitadas

- **Hora fora do balão.** Abriria um vão entre mensagens seguidas, e o contorno se partiria.
- **Hora só na última de cada grupo.** Esconde as outras, e a conversa serve de registro.
- **Hora ao tocar ou passar o mouse.** No celular ninguém descobre.
- **O produto passar a hora já escrita.** Cada um escreveria de um jeito, e o dia não sairia dela.
- **Aceitar qualquer conteúdo em `text`.** O produto poderia pôr no balão o que o contorno não mede.
- **Adivinhar endereço sem `https://`.** “fim.Depois” também parece um.

## Consequências

- Com a hora, os balões curtos ficam mais largos.
- Quem já usa o `Chat` vê os endereços virarem links ao atualizar.
