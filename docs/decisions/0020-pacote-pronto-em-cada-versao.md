# 0020 — Pacote pronto anexado a cada versão

Status: aceito | Data: 2026-12-18

## Contexto

A instalação pelo GitHub baixa o código e monta o pacote no computador de quem
instala. Um projeto que instala com `--ignore-scripts`, por segurança, recebia o
pacote **sem `dist/`**: nenhum componente. O mesmo vale para gerenciadores que
bloqueiam scripts por padrão.

## Decisão

Ao criar a etiqueta `vX.Y.Z`, o GitHub testa, monta e anexa o arquivo
`baseline-ui-X.Y.Z.tgz` à versão. Instalar por ele não roda script nenhum:

```bash
npm install https://github.com/alehinjae/baseline-ui/releases/download/v0.12.0/baseline-ui-0.12.0.tgz
```

O lockfile guarda o hash do arquivo. A instalação por etiqueta
(`github:alehinjae/baseline-ui#v0.12.0`) continua funcionando.

## Alternativas rejeitadas

- **Registro npm.** O nome `baseline-ui` é de outra pessoa; outro nome mudaria
  todos os imports.
- **GitHub Packages.** Exige token até para instalar pacote público.
- **Guardar `dist/` no git.** Todo PR traria arquivos gerados, que podem
  divergir do código.

## Consequências

- Só versões a partir da 0.12.0 têm o arquivo.
- A etiqueta precisa ser igual à versão do `package.json`, ou o envio falha.
