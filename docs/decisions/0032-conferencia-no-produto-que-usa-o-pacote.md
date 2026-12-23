# 0032 — Conferência no produto que usa o pacote

Status: aceito | Data: 2026-12-23

## Contexto

As garantias do baseline-ui valiam só dentro deste repositório. No produto, a regra
"não invente estilo" era uma frase no `AGENTS.md`. Um produto montado com agente de
IA mostrou o resultado: botões refeitos à mão, a marca de linha selecionada da
`Table` copiada para outra peça, quadros e avisos próprios ao lado de `Card` e
`Alert`. Tudo usava `var(--bl-*)`, e por isso a conferência de tokens do produto
passava. Token certo não impede peça inventada.

## Decisão

1. O pacote traz o comando `baseline-check`. Ele lê o código da tela e reprova
   elemento comum onde já existe componente, controle disfarçado, componente de
   outra biblioteca, estilo por cima de componente, fundo, borda ou sombra em peça
   própria, valor solto e token que não existe.
2. A tela decide **onde a peça fica e quanto ocupa**. Como ela é vem do componente
   e da marca. Por isso `flex`, `margin` e `width` passam num componente, e
   `padding`, `color` e `border` não.
3. Quem já tem peças assim começa com `--start`, que grava o que existe em
   `baseline.exceptions.json`. Essa parte da lista só diminui: item resolvido
   precisa sair, e nenhum comando acrescenta.
4. Exceção nova é escrita à mão, com o motivo, e `--since <commit>` acusa no CI a
   lista que cresceu. Quem decide é o dono do produto.
5. O que o comando não sabe ler (Sass, Vue) reprova. Passar sem conferir seria pior.

## Alternativas rejeitadas

- **Regra de ESLint.** Não enxerga o CSS, onde ficou a maior parte dos casos, e
  exigiria que todo produto tivesse ESLint.
- **Só reforçar o texto do `AGENTS.md`.** Já existia, e não segurou.
- **Bloquear pelo CSS do pacote** (`!important`, Shadow DOM). Impediria a posição
  junto com a aparência, e não veria a peça própria.
- **Lista por número de linha.** Qualquer edição no arquivo a deixaria velha.

## Consequências

- O produto precisa chamar o comando no build ou no CI: instalar o pacote não basta.
- Falta de componente aparece como pedido, com a tela parada até alguém decidir.
- Limites de hoje: não confere classes utilitárias do Tailwind, nem classe que passa
  por um componente do próprio produto antes de chegar ao do baseline-ui. Letra e
  cor de texto em peça própria passam se vierem de token.
- As exceções continuam sendo um arquivo que alguém pode editar. A conferência
  deixa a mudança visível; quem aprova é uma pessoa.
