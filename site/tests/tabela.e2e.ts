// O que só um navegador de verdade mostra no Table: rolagem, cabeçalho preso,
// papéis em cartões e o clique na linha (ADRs 0030 e 0031).
import { expect, test, type Page } from '@playwright/test'
import { ativarExemplos } from './apoio'

const caso = async (page: Page) => {
  await page.goto('http://localhost:4392/casos/table/')
  await expect(page.locator('astro-island')).not.toHaveAttribute('ssr')
}
const exemplos = async (page: Page) => {
  await page.goto('/componentes/table/')
  await ativarExemplos(page)
}
/** troca os textos longos por curtos: a tabela passa a caber na largura */
const encurtar = (page: Page) =>
  page.evaluate(() => {
    const andar = document.createTreeWalker(
      document.querySelector('.bl-table')!,
      NodeFilter.SHOW_TEXT,
    )
    while (andar.nextNode()) andar.currentNode.textContent = 'Curto'
  })

test('a caixa só rola quando a tabela não cabe, e aí o teclado chega a ela', async ({ page }) => {
  await page.setViewportSize({ width: 1000, height: 500 })
  await caso(page)
  const caixa = page.locator('.bl-table').first()
  await expect(caixa).toHaveAttribute('data-bl-overflow', 'scroll')
  await expect(caixa).toHaveAttribute('role', 'region')
  await page.keyboard.press('Tab')
  await expect(caixa).toBeFocused()
  await page.keyboard.press('ArrowRight')
  await expect.poll(() => caixa.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0)

  await encurtar(page)
  await expect(caixa).toHaveAttribute('data-bl-overflow', 'none')
  await expect(caixa).not.toHaveAttribute('tabindex')
})

test('o cabeçalho preso acompanha a página quando a tabela cabe', async ({ page }) => {
  await page.setViewportSize({ width: 1000, height: 220 })
  await caso(page)
  const caixa = page.locator('.bl-table').first()
  await encurtar(page)
  await expect(caixa).toHaveAttribute('data-bl-overflow', 'none')
  const cabecalho = caixa.getByRole('columnheader').first()
  const topo = () => cabecalho.evaluate((el) => Math.round(el.getBoundingClientRect().top))
  await page.evaluate(() => window.scrollTo(0, 100))
  await expect.poll(topo).toBe(0)

  // embaixo de uma barra do produto
  await caixa.evaluate((el) => el.style.setProperty('--table-header-offset', '40px'))
  await expect.poll(topo).toBe(40)
})

test('com max-height, o cabeçalho fica preso dentro da caixa, nas duas direções', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1000, height: 600 })
  await caso(page)
  const caixa = page.locator('.bl-table').first()
  await caixa.evaluate((el) => (el.style.maxHeight = '140px'))
  await caixa.evaluate((el) => el.scrollTo(100, 80))
  const [fora, dentro] = await Promise.all([
    caixa.boundingBox(),
    caixa.getByRole('columnheader').first().boundingBox(),
  ])
  expect(Math.round(dentro!.y)).toBe(Math.round(fora!.y))
  expect(Math.round(dentro!.x)).toBe(Math.round(fora!.x - 100))
})

test('em cartões, a tabela continua tabela para o leitor de tela', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 })
  await exemplos(page)
  const tabela = page.locator('.demo-previa table').first()
  const linha = tabela.locator('.bl-table-body tr').first()
  expect(await linha.evaluate((el) => getComputedStyle(el).display)).toBe('block')
  // a árvore que o navegador entrega, e não o atributo escrito no HTML
  const cdp = await page.context().newCDPSession(page)
  const { nodes } = await cdp.send('Accessibility.getFullAXTree')
  const total = (papel: string) => nodes.filter((n) => n.role?.value === papel).length
  const contar = (seletor: string) =>
    page.evaluate((s) => document.querySelectorAll(s).length, seletor)
  expect(nodes.find((n) => n.role?.value === 'table')?.name?.value).toBe('Pedidos de julho')
  expect(total('columnheader')).toBe(await contar('.bl-table-head'))
  expect(total('rowheader')).toBe(await contar('.bl-table-row-header, .bl-table-group-header'))
  // o nome da coluna aparece, mas o leitor de tela já o lê do cabeçalho
  await expect(linha.getByText('Situação')).toBeVisible()
  await expect(linha.getByRole('cell', { name: 'Entregue', exact: true })).toHaveCount(1)
})

test('a linha responde ao clique, não a uma seleção, e o anel de foco envolve ela toda', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await exemplos(page)
  const linhas = page.locator('.demo-previa').first().locator('.bl-table-body .bl-table-row')
  const botao = (i: number) => linhas.nth(i).getByRole('button')

  const valor = linhas.nth(0).getByRole('cell').last()
  const texto = (await valor.evaluate((el) => {
    const trecho = document.createRange()
    trecho.selectNodeContents(el.querySelector('.bl-table-cell-content')!)
    return trecho.getBoundingClientRect().toJSON()
  })) as DOMRect
  await page.mouse.move(texto.x + 2, texto.y + texto.height / 2)
  await page.mouse.down()
  await page.mouse.move(texto.x + texto.width - 2, texto.y + texto.height / 2, { steps: 5 })
  await page.mouse.up()
  expect(await page.evaluate(() => getSelection()?.toString().length)).toBeGreaterThan(3)
  await expect(botao(0)).toHaveAttribute('aria-expanded', 'false')

  // o primeiro clique só desfaz a seleção em alguns navegadores; o resultado é o mesmo
  await linhas.nth(1).getByRole('cell').first().click()
  await expect(botao(1)).toHaveAttribute('aria-expanded', 'true')

  await botao(0).focus()
  await page.keyboard.press('ArrowDown')
  await expect(botao(1)).toBeFocused()
  // Enter faz uma vez só: se fizesse duas, a linha voltaria a ficar aberta
  await page.keyboard.press('Enter')
  await expect(botao(1)).toHaveAttribute('aria-expanded', 'false')
  const contorno = (i: number) => linhas.nth(i).evaluate((el) => getComputedStyle(el).outlineStyle)
  expect(await contorno(1)).toBe('solid')
  expect(await contorno(0)).toBe('none')
})

test('nas cores forçadas do sistema, a linha escolhida e o foco continuam à vista', async ({
  page,
}) => {
  await page.emulateMedia({ forcedColors: 'active' })
  await caso(page)
  const linha = page.locator('.bl-table-row[data-bl-selected]').first()
  const barra = await linha.evaluate((el) => {
    const e = getComputedStyle(el.firstElementChild!, '::before')
    return { largura: parseFloat(e.borderInlineStartWidth), cor: e.borderInlineStartColor }
  })
  expect(barra.largura).toBeGreaterThanOrEqual(3)
  expect(barra.cor).not.toBe(
    await page.evaluate(() => getComputedStyle(document.body).backgroundColor),
  )
  await page.keyboard.press('Shift')
  await linha.locator('.bl-table-row-button').focus()
  expect(await linha.evaluate((el) => getComputedStyle(el).outlineStyle)).toBe('solid')
})

for (const largura of [1280, 375]) {
  test(`a espera tem a altura das linhas que chegam (${largura}px)`, async ({ page }) => {
    await page.setViewportSize({ width: largura, height: 800 })
    await exemplos(page)
    const demo = page.locator('.demo-previa').last()
    const altura = () => demo.locator('.bl-table').evaluate((el: HTMLElement) => el.offsetHeight)
    const antes = await altura()
    await demo.getByRole('button', { name: 'Pronta' }).click()
    await expect(demo.getByRole('rowheader')).toHaveCount(3)
    expect(Math.abs((await altura()) - antes)).toBeLessThanOrEqual(1)
  })
}

// O título da linha já encostou na borda, com o nome em três linhas ou com uma segunda
// linha embaixo dele. O respiro é medido no texto: a caixa do botão não conta. Em
// cartões, o que vem embaixo é o próximo dado, e não a borda.
for (const { modo, largura, densidade, altura, acima, abaixo } of [
  { modo: 'tabela', largura: 1000, densidade: 'default', altura: 44, acima: 8, abaixo: 8 },
  { modo: 'tabela compacta', largura: 1000, densidade: 'compact', altura: 36, acima: 4, abaixo: 4 },
  { modo: 'cartões', largura: 375, densidade: 'default', altura: 36, acima: 8, abaixo: 4 },
  {
    modo: 'cartões compactos',
    largura: 375,
    densidade: 'compact',
    altura: 36,
    acima: 8,
    abaixo: 4,
  },
]) {
  test(`o título da linha não encosta na borda: ${modo}`, async ({ page }) => {
    await page.setViewportSize({ width: largura, height: 800 })
    await caso(page)
    await encurtar(page)
    const medir = (linhasDoNome: string[], segunda?: string) =>
      page.evaluate(
        ({ linhasDoNome, segunda, densidade }) => {
          const caixa = document.querySelector<HTMLElement>('.bl-table')!
          caixa.dataset.blDensity = densidade
          const celula = caixa.querySelectorAll('.bl-table-row-header')[1]!
          const botao = celula.querySelector('button')!
          botao.innerHTML = linhasDoNome.join('<br>')
          while (botao.nextSibling) botao.nextSibling.remove()
          if (segunda) botao.insertAdjacentHTML('afterend', `<span>${segunda}</span>`)
          const andar = document.createTreeWalker(celula, NodeFilter.SHOW_TEXT)
          const trecho = document.createRange()
          const textos: DOMRect[] = []
          while (andar.nextNode()) {
            trecho.selectNodeContents(andar.currentNode)
            textos.push(...trecho.getClientRects())
          }
          const { bottom, height } = celula.getBoundingClientRect()
          return {
            linhas: textos.length,
            altura: height,
            acima:
              Math.min(...textos.map((t) => t.top)) -
              celula.parentElement!.getBoundingClientRect().top,
            abaixo: bottom - Math.max(...textos.map((t) => t.bottom)),
          }
        },
        { linhasDoNome, segunda, densidade },
      )
    for (const [nome, medida, linhas] of [
      ['uma linha', await medir(['Curto']), 1],
      ['nome em três linhas', await medir(['Um nome', 'que ocupa', 'três linhas']), 3],
      ['nome e segunda linha', await medir(['Curto'], 'Segunda linha'), 2],
    ] as const) {
      expect(medida.linhas, nome).toBe(linhas)
      expect.soft(medida.acima, `${nome}: espaço acima`).toBeGreaterThanOrEqual(acima)
      expect.soft(medida.abaixo, `${nome}: espaço abaixo`).toBeGreaterThanOrEqual(abaixo)
      // o respiro não pode deixar a linha comum mais alta
      if (linhas === 1) expect(medida.altura, nome).toBe(altura)
    }
  })
}
