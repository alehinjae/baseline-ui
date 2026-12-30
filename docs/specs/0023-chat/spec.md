# 0023 — chat

Status: active
Owner: alehinjae
Related: ADR 0036, ADR 0026, ADR 0027, Spec 0009

## Problema

O chat líquido estava na área de testes do site desde 2026-12-20, junto com o canto das mensagens e a
curva entre formas. As decisões estavam tomadas na prática, mas nenhum produto podia usar
nada disso: a área de testes não entra no pacote. Quem precisa de uma conversa hoje monta
balões à mão, com cantos, rolagem e avisos próprios.

## Objetivos

- `Chat`: uma conversa entre duas pessoas, com lista, “digitando” e campo de escrever.
- O produto passa as mensagens e recebe o texto enviado. O movimento sai da diferença entre
  a lista de antes e a de agora, sem nenhum comando de animação.
- Os três testes saem de “Testando” para “Aprovado”, com o que foi decidido escrito na página.

## Não-objetivos

- Conversa em grupo, imagem, arquivo, texto formatado, hora e “visto”.
- Guardar as mensagens, falar com o servidor ou tentar de novo um envio que falhou.
- Deixar a pessoa escolher o canto ou a curva.

## Critério de aceite

- As 6 entregas do `AGENTS.md`, com `check-css` sem valor solto.
- Mensagens seguidas da mesma pessoa terminam como um contorno só, nas duas marcas.
- Quem está lendo mensagens antigas não é levado para o fim quando chega outra; quem envia é.
- Histórico carregado em cima não move o que está à vista.
- Com menos movimento, tudo já aparece no lugar.
- Sem JavaScript, as mensagens aparecem, cada uma com o próprio fundo.
- Texto longo não passa da tela a 320px, nas duas marcas.

## Por que essa ordem

O dono aprovou levar ao pacote tudo o que restava na área de testes. A barra de rolagem já
foi, na 0.14.0, e este componente depende dela.
