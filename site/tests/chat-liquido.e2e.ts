import { expect, test, type Page } from '@playwright/test'

const conversa = (page: Page) => page.getByRole('log', { name: 'Mensagens' })

async function abrir(page: Page) {
  await page.goto('/laboratorio/conversa/chat-liquido/')
  await expect(page.locator('astro-island').first()).not.toHaveAttribute('ssr')
}

async function enviar(page: Page, texto: string) {
  const campo = page.getByRole('textbox', { name: 'Mensagem' })
  await campo.fill(texto)
  await campo.press('Enter')
}

/** A massa do último grupo: quantos contornos separados, e a altura dela e do grupo. */
const massa = (page: Page) =>
  conversa(page)
    .getByRole('group')
    .last()
    .evaluate((grupo: HTMLElement) => {
      const path = grupo.querySelector('path')!
      return {
        parada: !grupo.querySelector<HTMLElement>('.falas')!.style.clipPath,
        pedacos: (path.getAttribute('d') ?? '').split('M').length - 1,
        sobra: Math.round(path.getBBox().height - grupo.offsetHeight),
      }
    })

const assentada = { parada: true, pedacos: 1, sobra: 0 }

test('mensagens enviadas em sequência terminam como uma massa só', async ({ page }) => {
  await abrir(page)
  for (const texto of ['Um', 'Dois, um pouco maior', 'Três', 'Quatro']) await enviar(page, texto)
  await expect.poll(() => massa(page)).toEqual(assentada)
  await expect(conversa(page).getByRole('group', { name: 'Você' }).locator('p')).toHaveCount(4)
  await expect(page.getByRole('textbox', { name: 'Mensagem' })).toBeFocused()
})

test('a resposta aparece no lugar de quem estava digitando', async ({ page }) => {
  await abrir(page)
  await enviar(page, 'Você vem?')
  await page.getByRole('button', { name: 'Ana responde' }).click()
  await expect(page.getByRole('status').filter({ hasText: 'digitando' })).toBeVisible()
  await expect(conversa(page).getByText('Vou sim!')).toBeVisible()
  await expect.poll(() => massa(page)).toEqual(assentada)
})

for (const reducedMotion of ['no-preference', 'reduce'] as const) {
  test(`apagar tira só a última mensagem (movimento: ${reducedMotion})`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion })
    await abrir(page)
    await enviar(page, 'Fica')
    await enviar(page, 'Sai')
    await page.getByRole('button', { name: 'Apagar a última' }).click()
    await expect(conversa(page).getByText('Sai')).toHaveCount(0)
    await expect(conversa(page).getByText('Fica')).toBeVisible()
    await expect.poll(() => massa(page)).toEqual(assentada)
  })
}

test('com menos movimento, a mensagem já chega no lugar', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await abrir(page)
  await enviar(page, 'Sem animação')
  await expect(conversa(page).getByText('Sem animação')).toBeVisible()
  expect(await massa(page)).toEqual(assentada)
})

test('quando a conversa começa a rolar, as mensagens não pulam e a barra avisa', async ({
  page,
}) => {
  await abrir(page)
  const janela = conversa(page)
  const largura = () => janela.evaluate((el) => el.clientWidth)
  // a altura do miolo, sem o deslocamento da mensagem que ainda está subindo
  const rola = () =>
    janela.evaluate((el) => {
      const estilo = getComputedStyle(el)
      const livre =
        el.clientHeight - parseFloat(estilo.paddingTop) - parseFloat(estilo.paddingBottom)
      return (el.firstElementChild as HTMLElement).offsetHeight > livre + 1
    })
  // guarda o aviso quando ele acontece: ele dura só 1,5 s
  await page.locator('.rolo-area').evaluate((area) => {
    const w = window as typeof window & { avisou?: boolean }
    w.avisou = false
    new MutationObserver(() => {
      if (area.hasAttribute('data-bl-notice')) w.avisou = true
    }).observe(area, { attributes: true })
  })
  const antes = await largura()
  for (let i = 1; i <= 20 && !(await rola()); i++) await enviar(page, `Mensagem ${i}`)
  expect(await rola()).toBe(true)
  expect(await largura()).toBe(antes)
  await expect
    .poll(() => page.evaluate(() => (window as typeof window & { avisou?: boolean }).avisou))
    .toBe(true)
})
