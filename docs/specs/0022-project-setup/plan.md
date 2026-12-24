# 0022 — project-setup — Plan

## Abordagem

### O comando

`baseline-init` vira o terceiro comando do pacote, em `dist/init.js`, montado por
`scripts/build-node.mjs` como os outros dois. São cinco arquivos:

| Arquivo                       | O que faz                                                               |
| ----------------------------- | ----------------------------------------------------------------------- |
| `scripts/init-cli.mjs`        | Lê as opções, mostra as mudanças e grava. Só ele toca no disco          |
| `scripts/setup/project.mjs`   | Descobre a raiz do git, a pasta do app, npm ou pnpm e as pastas da tela |
| `scripts/setup/changes.mjs`   | Recebe os arquivos como texto e devolve os textos novos                 |
| `scripts/setup/workflows.mjs` | Os dois workflows, com as pastas do produto já preenchidas              |
| `scripts/setup/update.mjs`    | A última versão, o trecho do changelog e o texto do PR                  |

Uso, sempre na pasta do app (a do `package.json` que tem o baseline-ui):

```bash
npx baseline-init app components          # mostra o que mudaria
npx baseline-init app components --write  # grava
npx baseline-init --status                # diz o que está ligado
```

Sem pastas, usa `src`. Se ela não existir, para e pede as pastas: não adivinha.

Primeiro, ele calcula todas as mudanças. Só grava se todas derem certo.

| Arquivo do produto                         | Mudança                                                                   |
| ------------------------------------------ | ------------------------------------------------------------------------- |
| `.mcp.json`, na raiz                       | Acrescenta `baseline-ui`, com o caminho a partir da raiz                  |
| `.mcp.json`, na pasta do app               | O mesmo, quando o app está numa subpasta                                  |
| `AGENTS.md`, na raiz                       | Um bloco entre `<!-- baseline-ui -->` e `<!-- /baseline-ui -->`           |
| `CLAUDE.md`, na raiz                       | O mesmo bloco, só se o arquivo existe e não importa o `AGENTS.md`         |
| `package.json` do app                      | Script `check:ui`, com `baseline-check` e as pastas                       |
| `baseline.exceptions.json`                 | Criado pelo `baseline-check --start`, só se há pendência e ele não existe |
| `.github/workflows/baseline-ui.yml`        | Roda `baseline-check --since` em cada PR e na branch principal            |
| `.github/workflows/baseline-ui-update.yml` | Procura versão nova uma vez por semana, ou quando alguém pede             |

- **O que já está ligado de outro jeito fica como está.** Se um script ou workflow do
  produto já chama `baseline-check`, o comando não cria um segundo.
- **Workflow editado pelo produto não é sobrescrito.** A primeira linha guarda um
  resumo (hash) do conteúdo. Se não bater, o comando avisa e mostra a diferença.

### `baseline-check` com várias pastas

`scripts/check-cli.mjs` passa a aceitar mais de um caminho. A lista de exceções já
guarda o caminho de cada arquivo, então o formato dela não muda. Pasta dentro de outra
não conta duas vezes.

### O aviso de versão nova

O workflow semanal tem duas partes, com permissões separadas:

1. **Preparar, só com leitura.** Instala o produto e roda `baseline-init --update`, que:
   - pergunta ao GitHub qual é a última versão e para se já é a instalada;
   - troca a versão com npm ou pnpm, sem rodar scripts de instalação;
   - roda de novo o script que chama `baseline-theme`, se houver, para refazer a marca;
   - roda o `baseline-check` e guarda o resultado, mesmo que reprove;
   - escreve o texto do PR, com o trecho do `CHANGELOG.md` que veio no pacote.
2. **Abrir o PR, com escrita.** Recebe só a diferença e o texto. Usa apenas `git` e
   `gh`, e não roda nada do produto nem do pacote.

A branch é sempre `baseline-ui/update`, então existe um PR só. Se alguém fez commit
nela, o workflow não a sobrescreve: comenta no PR que há versão mais nova. Se alguém
fechou o PR sem juntar, aquela versão não volta a avisar.

Se o GitHub recusar o PR, abre ou atualiza uma issue com o mesmo texto. Se também não
der, o workflow falha e explica o que ligar.

## Respostas às dúvidas da spec

- **Workflow próprio ou Renovate?** Próprio. O Renovate pede para instalar no
  repositório um app de terceiros com escrita no código, nos PRs e nos workflows. E não
  achamos na documentação o caso do nosso `.tgz`.
- **O workflow mora no produto ou aqui?** No produto, mas curto. A parte que tende a
  mudar fica no `baseline-init`, dentro do pacote. Assim, a correção chega pela
  atualização normal, com PR.
- **O caminho do MCP com a tela numa subpasta.** Medido em 2026-12-24: o Claude Code acha
  o `.mcp.json` da raiz, mas abre o servidor a partir da pasta em que foi aberto, e o
  caminho relativo falha. Um segundo arquivo na pasta do app resolve os dois pontos de
  partida. Mais fundo que isso, não funciona. O Codex não lê o `.mcp.json`: por isso o
  bloco do `AGENTS.md` aponta também para os guias do pacote.

## Decisões

O aviso por PR, com workflow no produto e sem segredo → ADR 0035.

## Verificação

- `scripts/setup.test.mjs` (`npm run test:scripts`): cada mudança, com arquivo que não
  existe, que já tem conteúdo do produto e que não dá para ler.
- `scripts/init-cli.test.mjs`: repositórios fictícios na raiz e em subpasta. Confere que
  sem `--write` nada muda, e que a segunda vez não muda nada.
- `scripts/check-cli.test.mjs`: várias pastas, uma lista.
- `scripts/update-workflow.test.mjs`: roda o script que abre o PR, com um `gh` de mentira:
  PR novo, o mesmo PR, PR recusado, commit de uma pessoa, issue e falha.
- `npm run check-package`: roda `baseline-init` a partir do `.tgz`, sem `node_modules`.
- Repositório de teste no GitHub, privado: os quatro casos do critério de aceite. Criar
  esse repositório depende do ok do dono.

A troca de versão já foi testada à mão em 2026-12-24, da 0.17.0 para a 0.18.0. Com npm e
com pnpm, a dependência trocou, sem scripts de instalação. Com npm, a diferença no
lockfile ficou só no baseline-ui.

### O que o repositório de teste mostrou

Rodado em 2026-12-24, num repositório privado com código fictício: tela em subpasta, com
npm e com pnpm. A 0.17.0 ainda não traz o `baseline-init`, então um passo a mais copiava
o comando para dentro dela. O resto era o workflow gerado.

Passaram: PR novo, o mesmo PR sem repetir, PR de versão anterior atualizado, commit de
uma pessoa preservado, PR recusado, issue, falha com explicação e nenhuma versão nova. A
verificação do PR esperou aprovação, como na documentação.

Três erros só apareceram ali, e foram corrigidos:

- Com as issues desligadas, o workflow falhava sem explicar: `gh issue list` também
  falha, e o script parava antes da mensagem.
- Cada aviso abria outra issue: `gh issue list --author 'app/github-actions'` volta
  vazio. O autor agora é conferido na resposta.
- Com pnpm e sem `packageManager`, o GitHub usa a versão mais nova, que recusou o lockfile
  da 10. O comando agora pede esse campo antes de escrever os workflows.

## Riscos / rollback

- **O comando estragar um arquivo do produto.** Por isso ele mostra antes, exige git sem
  mudanças pendentes nos arquivos que vai tocar e grava tudo ou nada. Desfazer é
  `git checkout`.
- **Versão nova com problema.** Ela chega como PR, com o resultado da conferência. O
  produto continua na anterior até alguém juntar.
- **O robô não muda workflow.** A lista de permissões do token padrão não tem uma para
  `.github/workflows`, e por isso o plano não conta com ela. Se a versão nova trouxer workflow novo, o PR pede para rodar
  `npx baseline-init --write` no computador.
- **Agenda parada.** O GitHub pode atrasar ou pular uma rodada, e em repositório público
  desliga a agenda depois de 60 dias sem atividade. `--status` lembra disso, e dá para
  rodar o workflow à mão.
- **Produto com pacote privado.** A instalação no workflow pode pedir uma credencial que
  só o produto conhece. O workflow falha com a mensagem do npm.
- Para voltar atrás, basta apagar os dois workflows, o bloco do `AGENTS.md` e a entrada
  do `.mcp.json`. Nenhum componente depende deles.
