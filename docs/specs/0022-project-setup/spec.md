# 0022 — project-setup

Status: active
Owner: alehinjae
Related: specs 0007 e 0019, ADRs 0015, 0020, 0032 e 0035

## Problema

O pacote já traz o servidor MCP e o `baseline-check`, mas cada produto precisa ligar
os dois à mão, e quase nenhum ligou. Dos quatro produtos conferidos em 2026-12-24:

- Um tem o `baseline-check` no CI. Os outros três usam versões anteriores a ele.
- Nenhum tem o MCP no `.mcp.json` da raiz.
- Cada um está numa versão: 0.3.0, 0.9.0, 0.13.1 e 0.18.0.

Um produto fica preso à versão que instalou, e isso é bom: nada muda no ar sem alguém
ver. Mas ninguém avisa que saiu versão nova. Um deles tem o Dependabot ligado e, mesmo
assim, continua na 0.3.0.

## Objetivos

1. **Um comando liga tudo.** `npx baseline-init`, rodado no produto, prepara:
   - o servidor MCP no `.mcp.json` da raiz;
   - a instrução para agentes no `AGENTS.md`, e no `CLAUDE.md` quando ele existe e não
     importa o `AGENTS.md`;
   - o `baseline-check` como script do `package.json` e num workflow do GitHub;
   - a lista de pendências, quando o produto já tem peças próprias;
   - o aviso de versão nova.
2. **Mostra antes de gravar.** Sem `--write`, só lista o que criaria ou mudaria.
3. **Não apaga nada do produto.** Completa os arquivos que já existem. Se não souber
   completar um deles, para e mostra o trecho para colar.
4. **Pode rodar de novo.** Com tudo ligado, não muda nada. Depois de uma versão nova,
   atualiza só o que ele mesmo escreveu.
5. **Diz o que falta.** `--status` mostra a versão instalada e quais partes estão ligadas.
6. **O aviso chega como PR.** Uma vez por semana, o produto procura versão nova. Se
   houver, abre um PR com a troca, o trecho do `CHANGELOG.md` entre as duas versões e o
   resultado do `baseline-check`. Quem junta é uma pessoa.
7. **Serve para a tela em qualquer pasta.** A tela pode estar numa subpasta do
   repositório, e o código dela, em mais de uma pasta (`app` e `components`, por
   exemplo). Hoje o `baseline-check` só aceita uma.

## Não-objetivos

- Juntar o PR ou publicar o produto sozinho.
- Atualizar os produtos que já estão atrasados. Cada um pede uma tarefa própria, com
  conferência visual. O comando só entra neles depois da primeira atualização.
- Mandar qualquer dado do produto para o baseline-ui. O produto pergunta; o baseline-ui
  não sabe quem o usa.
- Produto fora do GitHub, ou com Yarn ou Bun. O comando avisa e liga só o que der.
- Cópia do pacote dentro do produto (`file:`). O comando avisa que ela não recebe
  versão nova e não a troca.
- Conferir classes do Tailwind. Continua sendo um limite do `baseline-check` (ADR 0032).

## Critério de aceite

Conferido em projetos fictícios, a partir do pacote pronto:

- **Tela na raiz e em subpasta, com npm e com pnpm:** depois do comando, o MCP responde
  e o `baseline-check` roda.
- **Sem `--write`:** nenhum arquivo muda.
- **Duas vezes seguidas:** a segunda não muda nada.
- **Arquivos já existentes:** outro servidor no `.mcp.json`, texto próprio no
  `AGENTS.md` e outros scripts no `package.json` continuam como estavam.
- **Arquivo que não dá para ler:** o comando para sem gravar nada, nem nos outros.
- **Lista de pendências:** o comando nunca aumenta uma que já existe.
- **`baseline-check` com duas pastas:** acha problemas nas duas e usa uma lista só.

Conferido num repositório de teste no GitHub, porque depende dele:

- Com versão nova, aparece um PR. Rodando de novo, continua sendo um só, atualizado.
- Sem versão nova, nada aparece.
- Se o `baseline-check` da versão nova reprovar, o PR abre mesmo assim e diz o motivo.
- Se o repositório não deixa o GitHub Actions criar PR, o aviso chega como issue. Se
  nem isso der, o workflow falha com a explicação, e não passa em silêncio.

## O que já se sabe do GitHub

Conferido na documentação em 2026-12-24:

- A permissão para o Actions criar PR **vem desligada** em repositório de conta pessoal.
  O dono precisa ligar uma vez em cada um. O comando só avisa: não muda a configuração.
- Num PR criado com o token padrão do Actions, as outras verificações **esperam alguém
  aprovar** com um clique. Evitar o clique pediria um token próprio guardado em cada
  produto. Fica o clique, que não exige segredo nenhum.

## Dúvidas para o `plan.md`

Respondidas no [plano](./plan.md).

- Workflow próprio ou Renovate? O Renovate aceita regra por expressão, mas a
  documentação não mostra o caso do nosso `.tgz`. Precisa de um teste.
- O workflow fica inteiro no produto, ou chama um que mora aqui? Chamar um daqui
  corrige todos de uma vez, mas quebra a ideia de que nada muda no produto sem um PR.
- De qual pasta cada cliente abre o caminho do `.mcp.json`, quando a tela está numa
  subpasta?

## Por que essa ordem

Precisa do MCP no pacote (0007), do pacote pronto por versão (0012) e do
`baseline-check` (0019). Vem antes de mais componentes: hoje, o que se melhora aqui não
chega aos produtos.
