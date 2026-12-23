// OptionList: o que só um navegador real mede (Spec 0020).
import { expect, test } from '@playwright/test'
import { ativarExemplos } from './apoio'

test.beforeEach(async ({ page }) => {
  await page.goto('/componentes/optionlist/')
  await ativarExemplos(page)
})

test('o toque passa a marca para a opção escolhida', async ({ page }) => {
  const lista = page.locator('.demo-previa').getByRole('list', { name: 'Visões prontas' }).first()
  await lista.getByRole('button', { name: 'Sem responsável definido' }).click()
  await expect(lista.locator('[aria-current]')).toHaveText(['Sem responsável definido'])
})

test('nas cores forçadas do sistema, a escolhida continua à vista', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active' })
  const barra = await page
    .locator('.demo-previa .bl-option-list-item[aria-current]')
    .first()
    .evaluate((el) => {
      const { borderInlineStartWidth, borderInlineStartColor } = getComputedStyle(el, '::before')
      return {
        largura: parseFloat(borderInlineStartWidth),
        cor: borderInlineStartColor,
        fundo: getComputedStyle(document.body).backgroundColor,
      }
    })
  expect(barra.largura).toBeGreaterThanOrEqual(3)
  expect(barra.cor).not.toBe(barra.fundo)
})
