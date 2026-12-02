import { expect, test, type Page } from '@playwright/test'

const route = '/pt#demonstracao'
const stages = ['Business Manager', 'API oficial', 'WhatsApp', 'Cliente']

async function scrollRail(page: Page, fraction: number) {
  await page.locator('.journey-track').evaluate((rail, amount) => {
    const panel = rail.querySelector<HTMLElement>('.journey-pin')!
    const top = rail.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(panel).top)
    const range = rail.getBoundingClientRect().height - panel.offsetHeight
    document.documentElement.style.scrollBehavior = 'auto'
    window.scrollTo({ top: top + range * amount, behavior: 'auto' })
  }, fraction)
  await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))))
}

for (const size of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
  test('native scroll carries the message forward and back at ' + size.width + 'px', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    await page.setViewportSize(size)
    await page.goto(route)
    const rail = page.locator('.journey-track')
    await expect(rail).toHaveAttribute('data-pinned', 'true')
    const panel = rail.locator('.journey-pin')
    await scrollRail(page, .14)
    const packetStart = await panel.evaluate(el => [el.style.getPropertyValue('--journey-x'), el.style.getPropertyValue('--journey-y')])
    await scrollRail(page, .25)
    const packetMiddle = await panel.evaluate(el => [el.style.getPropertyValue('--journey-x'), el.style.getPropertyValue('--journey-y')])
    expect(packetMiddle).not.toEqual(packetStart)
    await expect(panel).toHaveAttribute('data-stage', '0')
    for (const index of [0, 1, 2, 3, 2, 1, 0]) {
      await scrollRail(page, .068 + index * .274)
      await expect(panel).toHaveAttribute('data-stage', String(index))
      await expect(panel.getByRole('button', { name: stages[index], exact: true })).toHaveAttribute('aria-pressed', 'true')
      if (index === 0) await expect(panel.locator('.journey-message')).toBeHidden()
      if (index === 3) await expect(panel.locator('.journey-scene').getByText('Olá! A atualização que você solicitou está disponível.', { exact: true }).last()).toBeVisible()
      const bounds = await panel.boundingBox()
      expect(bounds!.y).toBeGreaterThanOrEqual(0)
      expect(bounds!.y + bounds!.height).toBeLessThanOrEqual(size.height)
    }
    await scrollRail(page, .35)
    await panel.getByRole('button', { name: 'Reproduzir demonstração' }).click()
    await expect(panel.getByRole('button', { name: 'Pausar demonstração' })).toBeVisible()
    await panel.getByRole('button', { name: 'Pausar demonstração' }).click()
    const value = await panel.evaluate(el => el.style.getPropertyValue('--journey-progress'))
    await page.waitForTimeout(180)
    expect(await panel.evaluate(el => el.style.getPropertyValue('--journey-progress'))).toBe(value)
  })
}

test('reduced motion allows direct selection of all message stages without pinning', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(route)
  const rail = page.locator('.journey-track')
  await expect(rail).toHaveAttribute('data-pinned','false')
  for (const index of [1, 3, 0]) {
    const button = rail.getByRole('button', { name: stages[index], exact: true })
    await button.focus()
    await page.keyboard.press('Enter')
    await expect(button).toHaveAttribute('aria-pressed','true')
  }
})
