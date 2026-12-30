// Roda de verdade o script que abre o PR no produto (ADR 0035), com um git remoto
// numa pasta e um `gh` de mentira que só responde o combinado e anota o que pediram.
import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { delimiter, join, resolve } from 'node:path'
import { after, test } from 'node:test'
import { updateWorkflow } from './setup/workflows.mjs'

const yaml = updateWorkflow({ appPath: '', manager: 'npm', folders: ['src'] })
const script = yaml.slice(yaml.lastIndexOf('run: |\n') + 7).replaceAll(/^ {10}/gm, '')

// no Windows, `bash` sozinho pode ser o do WSL: usa o que vem com o git
const bash =
  process.platform === 'win32'
    ? resolve(
        execFileSync('git', ['--exec-path'], { encoding: 'utf8' }).trim(),
        '../../../bin/bash.exe',
      )
    : 'bash'

const GH = `#!/usr/bin/env bash
dir="$GH_DIR"
printf '%s\\n' "$*" >> "$dir/pedidos"
resposta() { cat "$dir/$1" 2>/dev/null || true; }
case "$1 $2" in
  'pr list') [[ "$*" == *'--state closed'* ]] && resposta recusados || resposta aberto ;;
  'pr view') [[ "$*" == *'--json title'* ]] && resposta titulo || resposta comentarios ;;
  # como o de verdade: falha com as issues desligadas, e --author não acha o robô
  'issue list') [ ! -e "$dir/sem-issue" ] || exit 1
    [[ "$*" == *'--author app/'* ]] || resposta issue ;;
  'pr create') [ ! -e "$dir/sem-pr" ] ;;
  'issue create') [ ! -e "$dir/sem-issue" ] ;;
esac
`
const BOT = ['github-actions[bot]', '41898282+github-actions[bot]@users.noreply.github.com']
const made = []
after(() =>
  made.forEach((d) => rmSync(d, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })),
)

function scene(answers = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'baseline-pr-'))
  made.push(dir)
  const [remote, work, gh, temp] = ['remoto', 'copia', 'gh', 'temp'].map((n) => join(dir, n))
  const git = (cwd, [name, email], ...args) =>
    execFileSync('git', ['-c', `user.name=${name}`, '-c', `user.email=${email}`, ...args], {
      cwd,
      encoding: 'utf8',
      stdio: 'pipe',
    })
  const person = ['Pessoa', 'p@exemplo.com']
  for (const d of [remote, gh, join(temp, 'baseline-ui')]) mkdirSync(d, { recursive: true })
  git(remote, person, 'init', '-q', '--bare', '-b', 'main')
  git(dir, person, 'clone', '-q', remote, work)
  git(work, person, 'config', 'core.autocrlf', 'false')
  git(work, person, 'switch', '-q', '-C', 'main')
  const file = join(work, 'package.json')
  writeFileSync(file, 'versao 1\n')
  git(work, person, 'add', '.')
  git(work, person, 'commit', '-qm', 'a')
  git(work, person, 'push', '-q', 'origin', 'main')
  writeFileSync(file, 'versao 2\n')
  writeFileSync(join(temp, 'baseline-ui/update.patch'), git(work, person, 'diff'))
  git(work, person, 'checkout', '-q', '--', '.')
  writeFileSync(join(temp, 'baseline-ui/body.md'), 'corpo do PR\n')
  writeFileSync(join(gh, 'gh'), GH, { mode: 0o755 })
  for (const [name, text] of Object.entries(answers)) writeFileSync(join(gh, name), text)

  return {
    /** deixa um commit no ramo do aviso, de quem for */
    commitOnBranch(author) {
      git(work, author, 'switch', '-q', '-C', 'x')
      writeFileSync(file, `de ${author[0]}\n`)
      git(work, author, 'commit', '-qam', 'b')
      git(work, author, 'push', '-q', '--force', 'origin', 'HEAD:refs/heads/baseline-ui/update')
      git(work, author, 'switch', '-q', 'main')
    },
    run() {
      const { status, stdout, stderr } = spawnSync(bash, ['-c', script], {
        cwd: work,
        encoding: 'utf8',
        env: {
          ...process.env,
          PATH: `${gh}${delimiter}${process.env.PATH}`,
          GH_DIR: gh.replaceAll('\\', '/'),
          RUNNER_TEMP: temp.replaceAll('\\', '/'),
          VERSAO: '0.18.0',
          BASE: 'main',
          GITHUB_SERVER_URL: 'https://github.com',
          GITHUB_REPOSITORY: 'x/y',
        },
      })
      return { status, out: stdout + stderr }
    },
    asked: () => readFileSync(join(gh, 'pedidos'), 'utf8'),
    branch() {
      try {
        return git(remote, person, 'show', 'baseline-ui/update:package.json')
      } catch {
        return null
      }
    },
    issueText: () => {
      const path = join(temp, 'baseline-ui/issue.md')
      return existsSync(path) ? readFileSync(path, 'utf8') : null
    },
  }
}
const TITLE = 'Atualizar o baseline-ui para a 0.18.0'

test('sem PR: cria o ramo e abre um', () => {
  const s = scene()
  const { status, out } = s.run()
  assert.equal(status, 0, out)
  assert.equal(s.branch(), 'versao 2\n')
  assert.match(s.asked(), /^pr create --base main --head baseline-ui\/update/m)
  assert.doesNotMatch(s.asked(), /issue/)
})

test('PR desta versão já aberto, ou recusado: não faz nada', () => {
  for (const answers of [{ aberto: '7', titulo: TITLE }, { recusados: `outro\n${TITLE}\n` }]) {
    const s = scene(answers)
    assert.equal(s.run().status, 0)
    assert.equal(s.branch(), null)
    assert.doesNotMatch(s.asked(), /pr (create|edit)/)
  }
})

test('PR de versão anterior: atualiza o mesmo', () => {
  const s = scene({ aberto: '7', titulo: 'Atualizar o baseline-ui para a 0.17.0' })
  s.commitOnBranch(BOT)
  const { status, out } = s.run()
  assert.equal(status, 0, out)
  assert.equal(s.branch(), 'versao 2\n')
  assert.match(s.asked(), new RegExp(`^pr edit 7 --title ${TITLE}`, 'm'))
  assert.doesNotMatch(s.asked(), /pr create/)
})

test('ramo com commit de uma pessoa: só comenta, e uma vez', () => {
  const s = scene({ aberto: '7', titulo: 'antigo' })
  s.commitOnBranch(['Pessoa', 'p@exemplo.com'])
  assert.equal(s.run().status, 0)
  assert.equal(s.branch(), 'de Pessoa\n')
  const comment = s.asked().match(/^pr comment 7 --body (.*)$/m)[1]

  const again = scene({ aberto: '7', titulo: 'antigo', comentarios: `oi\n${comment}\n` })
  again.commitOnBranch(['Pessoa', 'p@exemplo.com'])
  assert.equal(again.run().status, 0)
  assert.doesNotMatch(again.asked(), /pr comment/)

  const orphan = scene()
  orphan.commitOnBranch(['Pessoa', 'p@exemplo.com'])
  assert.equal(orphan.run().status, 1)
  assert.equal(orphan.branch(), 'de Pessoa\n')
})

test('GitHub recusa o PR: avisa por issue, nova ou a mesma', () => {
  const s = scene({ 'sem-pr': '' })
  assert.equal(s.run().status, 0)
  assert.match(s.asked(), /^issue create/m)
  assert.match(s.issueText(), /compare\/main\.\.\.baseline-ui\/update\?expand=1[\s\S]*corpo do PR/)

  const again = scene({ 'sem-pr': '', issue: '9' })
  assert.equal(again.run().status, 0)
  assert.match(again.asked(), /^issue edit 9/m)
})

test('nem PR nem issue: falha e explica', () => {
  const { status, out } = scene({ 'sem-pr': '', 'sem-issue': '' }).run()
  assert.equal(status, 1)
  assert.match(out, /::error::não deu para avisar/)
})
