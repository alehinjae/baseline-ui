// O componente Chat, no primeiro exemplo da página dele (Spec 0023).
import { expect, test, type Page } from '@playwright/test'

const exemplo = (page: Page) => page.locator('.bl-chat').first()
const conversa = (page: Page) => exemplo(page).getByRole('log')
const campo = (page: Page) => exemplo(page).getByRole('textbox')

async function abrir(page: Page) {
  await page.goto('/componentes/chat/')
  await expect(page.locator('astro-island:has(.bl-chat)').first()).not.toHaveAttribute('ssr')
  await exemplo(page).scrollIntoViewIfNeeded()
}

async function enviar(page: Page, texto: string) {
  await campo(page).fill(texto)
  await campo(page).press('Enter')
}

/** Um contorno só, parado e do tamanho exato do grupo que tem esse texto. */
const massa = (page: Page, texto: string) =>
  conversa(page)
    .getByRole('group')
    .filter({ hasText: texto })
    .evaluate((grupo: HTMLElement) => {
      const path = grupo.querySelector('path')!
      return {
        parada: !grupo.querySelector<HTMLElement>('.bl-chat-messages')!.style.clipPath,
        pedacos: (path.getAttribute('d') ?? '').split('M').length - 1,
        sobra: Math.round(path.getBBox().height - grupo.offsetHeight),
      }
    })
const assentada = { parada: true, pedacos: 1, sobra: 0 }

for (const reducedMotion of ['no-preference', 'reduce'] as const) {
  test(`a enviada se junta às outras, e a resposta chega (movimento: ${reducedMotion})`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion })
    await abrir(page)
    await enviar(page, 'Obrigado')
    await expect(campo(page)).toBeFocused()
    await expect(exemplo(page).getByRole('status')).toHaveText('Ana está digitando')
    if (reducedMotion === 'reduce') expect(await massa(page, 'Obrigado')).toEqual(assentada)
    await expect.poll(() => massa(page, 'Obrigado')).toEqual(assentada)
    await expect(conversa(page).getByRole('group', { name: 'Você' }).locator('p')).toHaveCount(3)
    await expect(conversa(page).getByText('Vou conferir')).toBeVisible()
    await expect.poll(() => massa(page, 'Vou conferir')).toEqual(assentada)
    await expect(exemplo(page).getByRole('status')).toBeEmpty()
  })
}

test('quem lê mensagens antigas não é levado para o fim pela resposta', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await abrir(page)
  for (let i = 1; i <= 12; i++) await enviar(page, `Mensagem ${i}`)
  const distancia = () =>
    conversa(page).evaluate((el) => Math.round(el.scrollHeight - el.scrollTop - el.clientHeight))
  expect(await distancia()).toBeLessThanOrEqual(1)
  await conversa(page).evaluate((el) => el.scrollTo(0, 0))
  await expect(conversa(page).getByText('Vou conferir').last()).toBeAttached()
  await expect(exemplo(page).getByRole('status')).toBeEmpty()
  expect(await conversa(page).evaluate((el) => el.scrollTop)).toBe(0)
  await enviar(page, 'De volta')
  await expect.poll(distancia).toBeLessThanOrEqual(1)
})

test('a hora e o link cabem no contorno, e a enviada abre o dia de hoje', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await abrir(page)
  await expect(conversa(page).locator('.bl-chat-day')).toHaveText(['5 de janeiro de 2026'])
  await enviar(page, 'Veja https://exemplo.com/a.')
  await expect(conversa(page).locator('.bl-chat-day').last()).toHaveText('Hoje')
  await expect.poll(() => massa(page, 'Veja')).toEqual(assentada)
  const link = conversa(page).getByRole('link', { name: 'https://exemplo.com/a' })
  await expect(link).toHaveAttribute('target', '_blank')
  await expect(conversa(page).locator('time').last()).toHaveText(/^\d{2}:\d{2}$/)
})

test('um endereço comprido não alarga a conversa numa tela estreita', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  await abrir(page)
  await enviar(page, 'https://exemplo.com.br/' + 'endereco-muito-comprido'.repeat(4))
  expect(await conversa(page).evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0)
})

test.describe('em outro fuso', () => {
  test.use({ timezoneId: 'Asia/Tokyo' })
  test('a hora é a de quem lê, sem erro ao assumir o HTML do servidor', async ({ page }) => {
    const erros: string[] = []
    page.on('console', (m) => m.type() === 'error' && erros.push(m.text()))
    page.on('pageerror', (e) => erros.push(String(e)))
    await abrir(page)
    await expect(conversa(page).locator('time').first()).toHaveText('22:02')
    expect(erros).toEqual([])
  })
})

test('o canto acompanha a marca', async ({ page }) => {
  await abrir(page)
  const contorno = () => conversa(page).locator('path').first().getAttribute('d')
  await expect.poll(contorno).toBeTruthy()
  const antes = await contorno()
  await page.evaluate(() => (document.documentElement.dataset.blBrand = 'feira'))
  await expect.poll(contorno).not.toBe(antes)
})

test.describe('sem JavaScript', () => {
  test.use({ javaScriptEnabled: false })
  test('as mensagens aparecem, cada uma com o próprio fundo', async ({ page }) => {
    await page.goto('/componentes/chat/')
    await expect(conversa(page).getByText('Que bom!')).toBeVisible()
    await expect(page.locator('.bl-chat-message').first()).not.toHaveCSS(
      'background-color',
      'rgba(0, 0, 0, 0)',
    )
  })
})
