# Ligar o baseline-ui num produto

`baseline-init` liga de uma vez o que faz as regras valerem num produto
([ADR 0035](./decisions/0035-aviso-de-versao-nova-por-pr-no-produto.md)). Vem pronto no
pacote, a partir da 0.19.0.

## Como usar

Na pasta do `package.json` que instala o baseline-ui, diga onde está o código da tela:

```bash
npx baseline-init app components          # só mostra o que mudaria
npx baseline-init app components --write  # grava
npx baseline-init --status                # versão instalada e o que está ligado
```

Sem pastas, ele usa as do script que já existe, ou `src`. Antes de gravar, guarde no git
o que estiver mudado: assim dá para desfazer.

## O que ele liga

| Parte                 | Onde                                       | Para quê                                              |
| --------------------- | ------------------------------------------ | ----------------------------------------------------- |
| Consulta (MCP)        | `.mcp.json`                                | A IA vê as regras e os exemplos da versão instalada   |
| Regras para agentes   | `AGENTS.md`, e `CLAUDE.md` se for à parte  | Consultar antes, conferir depois, perguntar na falta  |
| Conferência da tela   | script `check:ui`                          | Reprova peça e visual inventados ([guia](./check.md)) |
| Pendências            | `baseline.exceptions.json`                 | O que já existia; só diminui                          |
| Conferência no GitHub | `.github/workflows/baseline-ui.yml`        | A mesma, em cada PR e na branch principal             |
| Aviso de versão nova  | `.github/workflows/baseline-ui-update.yml` | Um PR quando sai versão nova                          |

Rode de novo depois de cada versão. Ele atualiza só o que escreveu: workflow editado no
produto e conferência ligada de outro jeito ficam como estão.

## O aviso de versão nova

Toda segunda-feira, o produto procura versão nova. Se houver, abre um PR com a troca, a
marca gerada de novo, o que mudou e o resultado do `baseline-check`. **Nada entra
sozinho:** olhe as telas e junte.

- **Ligue uma vez no GitHub:** Settings → Actions → General → _Allow GitHub Actions to
  create and approve pull requests_. Sem isso, o aviso chega como issue, com um link que
  abre o PR.
- **As verificações do PR** esperam alguém aprovar que rodem.
- **Fechar o PR sem juntar** recusa aquela versão. A próxima avisa de novo.
- **Para não esperar a segunda-feira:** na aba Actions, abra "baseline-ui, versão nova" e
  use _Run workflow_.

## O que ele não faz

- **Um app por repositório.** Um segundo app precisa ser ligado à mão.
- **Workflows só com npm ou pnpm, no GitHub**, e com o pacote pronto da versão. Cópia do
  pacote dentro do produto não recebe aviso.
- **Com pnpm, diga a versão** no `package.json`: `"packageManager": "pnpm@10.33.2"`. Sem
  isso, o GitHub usa a mais nova, que pode recusar o lockfile.
- **O Codex não lê o `.mcp.json`.** Ele segue as regras do `AGENTS.md`, que apontam para
  os guias do pacote.
- **O Claude Code aberto numa pasta de dentro do app** (`app/src`, por exemplo) não acha
  o servidor. Abra na raiz do repositório ou na pasta do app.
