import { AxeBuilder } from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import {
  categorias,
  daCategoria,
  enderecoDaCategoria,
  enderecoDoTeste,
  estados,
  experimentos,
} from '../src/lib/laboratorio'
import { ativarExemplos, manifest, nomes, telas } from './apoio'

const paginas = [
  '/',
  '/en/',
  '/textos/',
  '/fundamentos/',
  '/ia/',
  '/qualidade/',
  '/novidades/',
  '/laboratorio/',
  ...categorias.map(({ id }) => enderecoDaCategoria(id)),
  ...experimentos.map(enderecoDoTeste),
  '/visao/',
  '/404.html',
  ...nomes.map((nome) => `/componentes/${nome.toLowerCase()}/`),
  ...telas,
]

const aparencias = [
  { tema: 'light', marca: null },
  { tema: 'dark', marca: null },
  { tema: 'light', marca: 'feira' },
  { tema: 'dark', marca: 'feira' },
] as const

for (const rota of paginas) {
  for (const { tema, marca } of aparencias) {
    const onde = `${rota} em ${tema}${marca ? ` na marca ${marca}` : ''}`
    test(`${onde}: sem erros, sem violação do axe, sem rolagem lateral`, async ({ page }) => {
      const erros: string[] = []
      page.on('pageerror', (erro) => erros.push(erro.message))
      page.on('console', (msg) => msg.type() === 'error' && erros.push(msg.text()))

      await page.emulateMedia({ colorScheme: tema, reducedMotion: 'reduce' })
      if (marca) await page.addInitScript((m) => localStorage.setItem('marca', m), marca)
      await page.goto(rota)
      await ativarExemplos(page)
      await page.evaluate(() => {
        for (const d of document.querySelectorAll('details')) d.open = true
      })

      for (const largura of [1280, 375]) {
        await page.setViewportSize({ width: largura, height: 800 })
        const sobra = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        )
        expect(sobra, `rolagem lateral em ${largura}px`).toBe(0)

        // Um exemplo pode trazer o próprio título de página, e esta regra lê
        // todos os títulos: a ordem dos que são do site é conferida abaixo.
        const { violations } = await new AxeBuilder({ page })
          .options({
            rules: { 'heading-order': { enabled: false } },
            // cada tela em quadro é uma página à parte, conferida pelo próprio endereço
            iframes: false,
          })
          .analyze()
        expect(
          violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`),
          `axe em ${largura}px`,
        ).toEqual([])
      }

      const niveis = await page.evaluate(() =>
        [...document.querySelectorAll('h1, h2, h3, h4, h5, h6')]
          .filter((titulo) => !titulo.closest('[data-previa]'))
          .map((titulo) => Number(titulo.tagName[1])),
      )
      expect(niveis[0], 'a página começa pelo h1').toBe(1)
      for (const [i, nivel] of niveis.slice(1).entries()) {
        expect(nivel - niveis[i], `título ${i + 2} pula um nível`).toBeLessThanOrEqual(1)
      }

      expect(erros).toEqual([])
    })
  }
}

test('a tela geral mostra todos os componentes do manifest', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.galeria > li > h3')).toHaveText(
    [...nomes].sort((a, b) => a.localeCompare(b)),
  )
})

test('cada página mostra todos os exemplos do seu componente', async ({ page }) => {
  for (const nome of nomes) {
    await page.goto(`/componentes/${nome.toLowerCase()}/`)
    await expect(page.locator('.demo')).toHaveCount(manifest.components[nome].usage.examples.length)
  }
})

test('os exemplos funcionam: o diálogo abre e fecha pelo teclado', async ({ page }) => {
  await page.goto('/componentes/dialog/')
  await ativarExemplos(page)
  const gatilho = page.getByRole('button', { name: 'Excluir projeto' })
  await gatilho.press('Enter')
  await expect(page.getByRole('dialog', { name: 'Excluir o projeto?' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toBeHidden()
  await expect(gatilho).toBeFocused()
})

test('o tema escolhido continua valendo na próxima página', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')
  await page.getByRole('button', { name: 'Tema escuro' }).click()
  await page.goto('/visao/')
  await expect(page.locator('html')).toHaveAttribute('data-bl-theme', 'dark')
  await expect(page.getByRole('button', { name: 'Tema claro' })).toBeVisible()
})

test('trocar a marca muda todas as peças e continua valendo na próxima página', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/componentes/button/')
  const botao = page.locator('.demo-previa .bl-button[data-bl-variant="solid"]').first()
  const aparencia = () =>
    botao.evaluate((el) => {
      const { backgroundColor, borderRadius, fontFamily, height } = getComputedStyle(el)
      return { backgroundColor, borderRadius, fontFamily, height }
    })
  const antes = await aparencia()

  await page.getByRole('button', { name: 'Marca Feira' }).click()
  await expect.poll(async () => (await aparencia()).backgroundColor).toBe('rgb(20, 83, 45)')
  const depois = await aparencia()
  for (const chave of Object.keys(antes) as (keyof typeof antes)[]) {
    expect(depois[chave], `${chave} não mudou com a marca`).not.toBe(antes[chave])
  }

  await page.goto('/fundamentos/')
  await expect(page.locator('html')).toHaveAttribute('data-bl-brand', 'feira')
  await expect(page.locator('[data-so-marca="feira"]')).toBeVisible()
  await expect(page.locator('[data-so-marca="padrao"]')).toBeHidden()
  await page.getByRole('button', { name: 'Ver na marca Padrão' }).click()
  await expect(page.locator('[data-so-marca="padrao"]')).toBeVisible()
})

test('copiar leva o código do exemplo para a área de transferência', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/componentes/switch/')
  const botao = page.getByRole('button', { name: /^Copiar código/ })
  await botao.click()
  await expect(page.getByRole('status').filter({ hasText: 'Copiado' })).toBeAttached()
  const copiado = await page.evaluate(() => navigator.clipboard.readText())
  expect(copiado).toContain("from 'baseline-ui'")
})

test('link de exemplo não tira a pessoa do site', async ({ page }) => {
  await page.goto('/componentes/buttonlink/')
  await page.getByRole('link', { name: 'Ver planos' }).click()
  await expect(page).toHaveURL(/\/componentes\/buttonlink\/$/)
})

test('o site ensina a instalar a versão atual e a ligar as regras', async ({ page }) => {
  await page.goto('/ia/')
  await expect(page.getByText(`baseline-ui-${manifest.version}.tgz`)).toBeVisible()
  await expect(page.getByText('npx baseline-init src --write')).toBeVisible()
  for (const tool of ['list_components', 'get_component', 'get_tokens', 'get_guarantees']) {
    await expect(page.locator('dt').filter({ hasText: tool })).toHaveCount(1)
  }
})

test('novidades abre na versão atual', async ({ page }) => {
  await page.goto('/novidades/')
  await expect(page.locator('details[open] h2')).toHaveText(manifest.version)
})

test('o laboratório lista todos os experimentos, com o estado de cada um', async ({ page }) => {
  await page.goto('/laboratorio/')
  const itens = page.locator('.garantias > li')
  await expect(itens).toHaveCount(experimentos.length)
  for (const { nome, estado } of experimentos) {
    const item = itens.filter({ has: page.getByRole('link', { name: nome, exact: true }) })
    await expect(item).toContainText(estados[estado].texto)
  }
})

for (const { largura, menu } of [
  { largura: 1280, menu: 'Laboratório' },
  { largura: 375, menu: 'Laboratório, no celular' },
]) {
  test(`o laboratório leva da categoria ao teste pelo menu (${largura}px)`, async ({ page }) => {
    await page.setViewportSize({ width: largura, height: 800 })
    const escolher = async (nome: string) => {
      if (largura < 768) await page.getByText('Categorias e testes').click()
      await page
        .getByRole('navigation', { name: menu, exact: true })
        .getByRole('link', { name: nome, exact: true })
        .click()
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(nome)
    }
    await page.goto('/laboratorio/')
    for (const { id, nome } of categorias) {
      await escolher(nome)
      await expect(page.locator('.garantias > li')).toHaveCount(daCategoria(id).length)
      for (const teste of daCategoria(id)) {
        await escolher(teste.nome)
        await expect(page).toHaveURL(enderecoDoTeste(teste))
        await expect(page.locator('.lateral [aria-current="page"]')).toHaveText(teste.nome)
      }
    }
  })
}

test('a barra reservada e a flutuante não mudam a largura da lista ao passar da altura', async ({
  page,
}) => {
  await page.goto('/laboratorio/estrutura/barra-de-rolagem/')
  await expect(page.locator('astro-island').first()).not.toHaveAttribute('ssr')
  const largura = (opcao: string) =>
    page.locator(`[data-opcao="${opcao}"] .rolagem-medida`).getAttribute('data-largura')
  await expect.poll(() => largura('flutuante')).toBeTruthy()
  const antes = { reservada: await largura('reservada'), flutuante: await largura('flutuante') }
  for (let i = 0; i < 4; i++) await page.getByRole('button', { name: 'Mais uma linha' }).click()
  const caixa = page.getByRole('region', { name: 'Flutuante' })
  await expect.poll(() => caixa.evaluate((el) => el.scrollHeight > el.clientHeight)).toBe(true)
  expect(await largura('reservada')).toBe(antes.reservada)
  expect(await largura('flutuante')).toBe(antes.flutuante)
})

test('a barra flutuante aparece sozinha quando a lista passa da altura, e depois some', async ({
  page,
}) => {
  await page.goto('/laboratorio/estrutura/barra-de-rolagem/')
  await expect(page.locator('astro-island').first()).not.toHaveAttribute('ssr')
  const barra = page.locator('[data-opcao="flutuante"] .bl-scroll-area-scrollbar')
  const opacidade = () => barra.evaluate((el) => Number(getComputedStyle(el).opacity))
  const mais = page.getByRole('button', { name: 'Mais uma linha' })
  await mais.click()
  // ainda cabe: nada aparece
  await page.waitForTimeout(300)
  expect(await opacidade()).toBe(0)
  await mais.click()
  await expect.poll(opacidade, { timeout: 1000 }).toBe(1)
  await expect.poll(opacidade, { timeout: 4000 }).toBe(0)
  // já rolava: outra linha não avisa de novo
  await mais.click()
  await page.waitForTimeout(300)
  expect(await opacidade()).toBe(0)
})
