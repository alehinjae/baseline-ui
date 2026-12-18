import { AxeBuilder } from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { readFileSync } from 'node:fs'

const manifest = JSON.parse(
  readFileSync(new URL('../../baseline.manifest.json', import.meta.url), 'utf8'),
) as { components: Record<string, { usage: { examples: unknown[] } }> }

const nomes = Object.keys(manifest.components)
const paginas = [
  '/',
  '/visao/',
  '/404.html',
  ...nomes.map((nome) => `/componentes/${nome.toLowerCase()}/`),
]

/** Exemplos só ganham vida quando aparecem: percorre a página até o fim. */
async function ativarExemplos(page: Page) {
  for (const ilha of await page.locator('astro-island').all()) {
    await ilha.locator('> *').first().scrollIntoViewIfNeeded()
    await expect(ilha).not.toHaveAttribute('ssr')
  }
}

for (const rota of paginas) {
  for (const tema of ['light', 'dark'] as const) {
    test(`${rota} em ${tema}: sem erros, sem violação do axe, sem rolagem lateral`, async ({
      page,
    }) => {
      const erros: string[] = []
      page.on('pageerror', (erro) => erros.push(erro.message))
      page.on('console', (msg) => msg.type() === 'error' && erros.push(msg.text()))

      await page.emulateMedia({ colorScheme: tema, reducedMotion: 'reduce' })
      await page.goto(rota)
      await ativarExemplos(page)
      for (const resumo of await page.locator('.demo-codigo summary').all()) await resumo.click()

      for (const largura of [1280, 375]) {
        await page.setViewportSize({ width: largura, height: 800 })
        const sobra = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        )
        expect(sobra, `rolagem lateral em ${largura}px`).toBe(0)

        // Um exemplo pode trazer o próprio título de página, e esta regra lê
        // todos os títulos: a ordem dos que são do site é conferida abaixo.
        const { violations } = await new AxeBuilder({ page })
          .disableRules('heading-order')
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
