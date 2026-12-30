// Os dois workflows que o baseline-init escreve no produto (ADR 0035).
// São curtos de propósito: o que tende a mudar mora no comando, dentro do pacote.

const install = {
  npm: '      - run: npm ci --ignore-scripts',
  // o corepack usa a versão do pnpm que o package.json pede
  pnpm: '      - run: corepack enable\n      - run: pnpm install --frozen-lockfile --ignore-scripts',
}
const exec = { npm: 'npx --no-install', pnpm: 'pnpm exec' }

const setup = ({ manager, nodeFile }) => `      - uses: actions/setup-node@v4
        with:
          ${nodeFile ? `node-version-file: ${nodeFile}` : 'node-version: 22'}
${install[manager]}`

const inApp = (appPath) =>
  appPath
    ? `    defaults:
      run:
        working-directory: ${appPath}
`
    : ''

export const checkWorkflow = (
  project,
) => `# Reprova peça e visual fora do baseline-ui. Escrito por npx baseline-init.
name: baseline-ui

on:
  push:
  pull_request:

permissions:
  contents: read

jobs:
  tela:
    # num push, só a branch principal: as outras já passam pelo PR
    if: github.event_name != 'push' || github.ref_name == github.event.repository.default_branch
    runs-on: ubuntu-latest
${inApp(project.appPath)}    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
          persist-credentials: false
${setup(project)}
      - name: Conferir a tela e a lista de exceções
        env:
          ANTES: \${{ github.event.pull_request.base.sha || github.event.before }}
        run: |
          if git cat-file -e "$ANTES^{commit}" 2>/dev/null; then
            ${exec[project.manager]} baseline-check ${project.folders.join(' ')} --since "$ANTES"
          else
            ${exec[project.manager]} baseline-check ${project.folders.join(' ')}
          fi
`

export const updateWorkflow = (
  project,
) => `# Procura versão nova do baseline-ui e avisa com um PR. Quem junta é uma pessoa.
# Escrito por npx baseline-init.
name: baseline-ui, versão nova

on:
  schedule:
    - cron: '23 9 * * 1'
  workflow_dispatch:

permissions: {}

concurrency:
  group: baseline-ui-update

jobs:
  # instala e roda código do produto e do pacote: só pode ler
  preparar:
    runs-on: ubuntu-latest
    permissions:
      contents: read
    outputs:
      versao: \${{ steps.busca.outputs.versao }}
${inApp(project.appPath)}    steps:
      - uses: actions/checkout@v4
        with:
          persist-credentials: false
${setup(project)}
      - id: busca
        env:
          GITHUB_TOKEN: \${{ github.token }}
        run: ${exec[project.manager]} baseline-init ${project.folders.join(' ')} --update "$RUNNER_TEMP/baseline-ui"
      - if: steps.busca.outputs.versao != ''
        uses: actions/upload-artifact@v4
        with:
          name: baseline-ui
          path: \${{ runner.temp }}/baseline-ui
          retention-days: 1

  # pode escrever: por isso só usa git e gh, e nada do produto nem do pacote
  avisar:
    needs: preparar
    if: needs.preparar.outputs.versao != ''
    runs-on: ubuntu-latest
    permissions:
      contents: write
      pull-requests: write
      issues: write
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - uses: actions/download-artifact@v4
        with:
          name: baseline-ui
          path: \${{ runner.temp }}/baseline-ui
      - env:
          GH_TOKEN: \${{ github.token }}
          VERSAO: \${{ needs.preparar.outputs.versao }}
          BASE: \${{ github.event.repository.default_branch }}
        run: |
          set -euo pipefail
          [[ "$VERSAO" =~ ^[0-9]+\\.[0-9]+\\.[0-9]+$ ]] || { echo "::error::versão inválida"; exit 1; }
          pasta="$RUNNER_TEMP/baseline-ui"
          ramo=baseline-ui/update
          titulo="Atualizar o baseline-ui para a $VERSAO"
          bot='41898282+github-actions[bot]@users.noreply.github.com'

          recusados=$(gh pr list --head "$ramo" --state closed --limit 100 --json title,mergedAt --jq '.[] | select(.mergedAt == null) | .title')
          if grep -qxF "$titulo" <<< "$recusados"; then
            echo "Alguém fechou o PR desta versão sem juntar. Nada a fazer."; exit 0
          fi

          pr=$(gh pr list --head "$ramo" --state open --json number --jq '.[0].number // empty')
          if [ -n "$pr" ] && [ "$(gh pr view "$pr" --json title --jq .title)" = "$titulo" ]; then
            echo "O PR $pr já avisa desta versão."; exit 0
          fi

          if git fetch -q origin "refs/heads/$ramo" 2>/dev/null; then
            autores=$(git log --format=%ae "origin/$BASE..FETCH_HEAD")
            if grep -vxF "$bot" <<< "$autores" | grep -q .; then
              if [ -z "$pr" ]; then
                echo "::error::o ramo $ramo tem commit de uma pessoa e nenhum PR aberto. Apague o ramo para voltar a receber o aviso."; exit 1
              fi
              aviso="Saiu a versão $VERSAO do baseline-ui. Este PR tem commit de uma pessoa, então não mexi nele."
              ditos=$(gh pr view "$pr" --json comments --jq '.comments[].body')
              grep -qxF "$aviso" <<< "$ditos" || gh pr comment "$pr" --body "$aviso"
              exit 0
            fi
          fi

          git config user.name 'github-actions[bot]'
          git config user.email "$bot"
          git switch -q -C "$ramo"
          git apply --index "$pasta/update.patch"
          git commit -q -m "$titulo"
          git push -q --force origin "HEAD:refs/heads/$ramo"

          if [ -n "$pr" ]; then
            gh pr edit "$pr" --title "$titulo" --body-file "$pasta/body.md"; exit 0
          fi
          if gh pr create --base "$BASE" --head "$ramo" --title "$titulo" --body-file "$pasta/body.md"; then
            exit 0
          fi

          # o repositório não deixa o Actions criar PR: avisa por issue
          {
            echo "O GitHub não deixou criar o PR. [Abra o PR com um clique]($GITHUB_SERVER_URL/$GITHUB_REPOSITORY/compare/$BASE...$ramo?expand=1)."
            echo
            echo "Para o próximo vir pronto: Settings → Actions → General → Allow GitHub Actions to create and approve pull requests."
            echo
            cat "$pasta/body.md"
          } > "$pasta/issue.md"
          issue=$(gh issue list --state open --limit 1000 --json number,title,author --jq '[.[] | select(.author.login == "app/github-actions") | select(.title | startswith("Atualizar o baseline-ui para a "))][0].number // empty') || issue=''
          if [ -n "$issue" ]; then
            gh issue edit "$issue" --title "$titulo" --body-file "$pasta/issue.md"
          else
            gh issue create --title "$titulo" --body-file "$pasta/issue.md"
          fi || { echo "::error::não deu para avisar por PR nem por issue. Ligue uma das duas opções nas configurações do repositório."; exit 1; }
`
