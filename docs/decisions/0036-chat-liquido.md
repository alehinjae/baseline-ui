# 0036 — Chat: um componente que recebe a lista e decide o movimento

Status: aceito | Data: 2026-12-30

## Contexto

O chat líquido foi aprovado na área de testes. Para virar componente, faltava decidir o canto
das mensagens, a curva entre elas, o que fazer com as molas e quanto o produto controla.

## Decisão

- **Um componente só, `Chat`.** O produto passa `messages`, `typing` e `onSend`. A gota que sai
  do campo, a resposta no lugar do “digitando” e a saída da apagada vêm da diferença entre a
  lista de antes e a de agora. O campo faz parte da peça, porque a gota sai de dentro dele.
- **Canto `radius.lg`**, no valor da marca. É o canto das superfícies e o maior que cabe num
  balão de uma linha sem virar pílula.
- **Curva contínua.** A borda se alisa ao longo do caminho, e um degrau pequeno vira uma onda.
- **A mola não vira token.** São sete molas afinadas entre si. Uma marca que mudasse só uma
  delas quebraria a fusão, e nenhum outro componente usa mola.
- **Só duas pessoas e só texto.** O desenho depende de cada pessoa ter um lado.

## Alternativas rejeitadas

- **Peças soltas (lista, balão, campo).** O contorno precisa medir todas juntas; separadas, o
  produto teria de ligar uma à outra na ordem certa.
- **Comandos de animação, como `chat.send()`.** O produto teria duas verdades: a lista dele e o
  que foi animado.
- **Filtro de SVG ou CSS para fundir os balões.** Borra o contorno, e o canto da marca se perde.
- **Tokens de mola.** Voltam à mesa quando um segundo componente usar mola.

## Consequências

- O `id` da mensagem tem de ser o mesmo do começo ao fim: trocar o provisório pelo do servidor
  faz a mensagem sair e entrar de novo.
- O movimento do chat é igual em todas as marcas; cor, canto, letra e espaço seguem cada uma.
- O laboratório guarda as comparações de canto e de curva, com o código do teste.
