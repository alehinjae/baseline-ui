// InlineButton e borda do Drawer: o que só um navegador real mede (Spec 0021).
import { expect, test } from '@playwright/test'
import { ativarExemplos } from './apoio'

test('InlineButton: não muda a altura da linha e tem 24px para o dedo', async ({ page }) => {
  await page.goto('/componentes/inlinebutton/')
  await ativarExemplos(page)
  const medida = await page
    .locator('.demo-previa .bl-inline-button')
    .first()
    .evaluate((botao) => {
      const frase = botao.parentElement!
      const area = parseFloat(getComputedStyle(botao, '::after').height)
      const com = frase.getBoundingClientRect().height
      const texto = document.createTextNode(botao.textContent!)
      botao.replaceWith(texto)
      const sem = frase.getBoundingClientRect().height
      texto.replaceWith(botao)
      return { area, com, sem }
    })
  expect(medida.area).toBeGreaterThanOrEqual(24)
  expect(medida.com).toBeCloseTo(medida.sem, 0)
})

test('Drawer: tem borda no lado que encosta na página', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto('/componentes/drawer/')
  await ativarExemplos(page)
  await page.locator('.demo-previa').getByRole('button').first().click()
  const gaveta = page.locator('.bl-drawer-popup')
  const lado = await gaveta.getAttribute('data-bl-side')
  await expect(gaveta).toHaveCSS(
    lado === 'start' ? 'border-right-width' : 'border-left-width',
    '1px',
  )
})
