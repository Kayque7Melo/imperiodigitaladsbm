import { expect, test, type Page } from '@playwright/test'

const productNames = ['250', '2K', '10K', '100K', 'Ilimitada']
const productImages = ['/media/bm-250.png', '/media/bm-2k.png', '/media/bm-10k.png', '/media/bm-100k.png', '/media/bm-ilimitada.png']
const languages = [
  { code: 'pt', lang: 'pt-BR', action: 'Consultar disponibilidade', privacy: 'Política de privacidade' },
  { code: 'en', lang: 'en', action: 'Check availability', privacy: 'Privacy policy' },
  { code: 'es', lang: 'es', action: 'Consultar disponibilidad', privacy: 'Política de privacidad' },
]

function checkFailures(page: Page) {
  const failures: string[] = []
  page.on('pageerror', error => failures.push(error.message))
  page.on('console', message => {
    if (message.type() === 'error') failures.push(message.text())
  })
  page.on('response', response => {
    if (response.status() >= 400) failures.push(`${response.status()} ${response.url()}`)
  })
  page.on('requestfailed', request => {
    const error = request.failure()?.errorText
    if (error && !error.includes('ERR_ABORTED')) failures.push(`${error} ${request.url()}`)
  })
  return failures
}

async function expectNoOverflow(page: Page) {
  const width = await page.evaluate(() => ({
    page: document.documentElement.scrollWidth,
    viewport: document.documentElement.clientWidth,
  }))
  expect(width.page).toBeLessThanOrEqual(width.viewport + 1)
}

async function verifyImages(page: Page) {
  const images = await page.locator('img:visible').all()
  for (const image of images) {
    await image.scrollIntoViewIfNeeded()
    await expect.poll(() => image.evaluate(element => {
      const img = element as HTMLImageElement
      return img.complete && img.naturalWidth > 0
    })).toBe(true)
  }
}

for (const width of [360, 390, 430, 768, 1024, 1440, 1920]) {
  test(`catalog, comparison and media at ${width}px`, async ({ page }) => {
    const failures = checkFailures(page)
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/pt')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.locator('#bms article')).toHaveCount(productNames.length)
    await expect.poll(() => page.locator('#bms .product-visual img').evaluateAll(images => images.map(image => image.getAttribute('src')))).toEqual(productImages)
    await page.evaluate(() => document.fonts.ready)
    await expectNoOverflow(page)
    await page.getByRole('button', { name: 'Comparar modelos' }).click()
    const table = page.locator('#model-comparison')
    await expect(table).toBeVisible()
    await expect(table.locator('tbody > tr')).toHaveCount(productNames.length)
    await expectNoOverflow(page)
    await page.getByRole('button', { name: 'Fechar comparativo' }).click()
    await expect(table).toBeHidden()
    for (const name of productNames) {
      const cta = page.locator(`article[data-product="${name}"] button`)
      await cta.scrollIntoViewIfNeeded()
      const bounds = await cta.boundingBox()
      expect(bounds).not.toBeNull()
      expect(bounds!.x).toBeGreaterThanOrEqual(-1)
      expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(width + 1)
    }
    await verifyImages(page)
    await expectNoOverflow(page)
    expect(failures).toEqual([])
  })
}

test('hero illustration stays in view while scroll completes its animation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/pt')
  const hero = page.locator('.hero')
  const drawing = page.locator('.scene-drawing')
  const image = page.locator('#inicio .hero-object img')
  const count = page.locator('.scene-count b')
  const initial = await drawing.boundingBox()
  expect(initial).not.toBeNull()
  expect(await hero.evaluate(element => element.getBoundingClientRect().height)).toBeGreaterThan(900)
  await expect(count).toHaveText('01')
  await expect(image).toHaveAttribute('src', '/media/hero-stack.webp')

  await page.evaluate(() => window.scrollTo(0, 80))
  await expect.poll(() => drawing.evaluate(element => Number(element.style.getPropertyValue('--assembly')))).toBeGreaterThan(.2)
  await expect(count).toHaveText('01')

  await page.evaluate(() => window.scrollTo(0, 250))
  await expect(count).toHaveText('02')
  await expect(image).toHaveAttribute('src', '/media/hero-assembled.webp')
  const automaticEntryDuration = await page.locator('#inicio .hero-object picture').evaluate(element => getComputedStyle(element).animationDuration)
  expect(automaticEntryDuration).toBe('0.18s')
  const during = await drawing.boundingBox()
  expect(during).not.toBeNull()
  expect(Math.abs(during!.y - initial!.y)).toBeLessThan(30)
  expect(during!.y).toBeGreaterThanOrEqual(70)
  expect(during!.y + during!.height).toBeLessThanOrEqual(900)

  await page.evaluate(() => window.scrollTo(0, 450))
  await expect(count).toHaveText('03')
  await expect(image).toHaveAttribute('src', '/media/hero-detail.webp')
  await expect.poll(() => drawing.evaluate(element => Number(element.style.getPropertyValue('--assembly')))).toBeGreaterThan(.9)
  await expectNoOverflow(page)
})

test('platform glass scene loads and respects reduced motion on desktop and mobile', async ({ page }) => {
  for (const width of [390, 1440]) {
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/pt')
    const section = page.locator('.platform-showcase')
    await section.scrollIntoViewIfNeeded()
    await expect(section.getByRole('heading', { name: 'Sua operação em movimento.' })).toBeVisible()
    await expect(section.getByText('Facebook', { exact: true }).first()).toBeVisible()
    await expect(section.getByText('WhatsApp', { exact: true }).first()).toBeVisible()
    await expect.poll(() => section.locator('.platform-glass-core img').evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)
    await expect.poll(() => section.locator('.platform-float--facebook').evaluate(element => getComputedStyle(element).animationName)).not.toBe('none')
    await expectNoOverflow(page)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await expect.poll(() => section.locator('.platform-float--facebook').evaluate(element => getComputedStyle(element).animationName)).toBe('none')
  }
})

test('all product inquiries preserve the model, number and keyboard focus', async ({ page }) => {
  await page.goto('/pt')
  for (const name of productNames) {
    const opener = page.locator(`article[data-product="${name}"] button`)
    await opener.click()
    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()
    await expect(dialog).toContainText(name)
    await expect(dialog).toContainText('Preço sob consulta')
    const url = new URL((await dialog.getByRole('link', { name: /WhatsApp/i }).getAttribute('href'))!)
    expect(url.origin + url.pathname).toBe('https://wa.me/5521967730618')
    expect(url.searchParams.get('text')).toContain(`BM ${name}.`)
    for (let i = 0; i < 4; i++) {
      await page.keyboard.press('Tab')
      await expect.poll(() => dialog.evaluate(node => node.contains(document.activeElement))).toBe(true)
    }
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    await expect(opener).toBeFocused()
  }
})

test('gallery cycles through three loaded views and wraps in both directions', async ({ page }) => {
  await page.goto('/pt')
  const scene = page.locator('#inicio picture img')
  await expect(scene).toHaveAttribute('src', '/media/hero-stack.webp')
  for (const view of ['assembled', 'detail', 'stack']) {
    await page.getByRole('button', { name: 'Próxima vista' }).click()
    await expect(scene).toHaveAttribute('src', `/media/hero-${view}.webp`)
    await expect.poll(() => scene.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)
  }
  await page.getByRole('button', { name: 'Vista anterior' }).click()
  await expect(scene).toHaveAttribute('src', '/media/hero-detail.webp')
})

test('mobile menu follows the chosen anchor and releases focus on Escape', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/pt')
  const toggle = page.locator('button[aria-controls="mobile-menu"]')
  await toggle.click()
  await expect(toggle).toHaveAttribute('aria-expanded', 'true')
  await page.locator('#mobile-menu').getByRole('link', { name: 'Nossas BMs' }).click()
  await expect(page).toHaveURL(/#bms$/)
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
  await toggle.click()
  await page.keyboard.press('Escape')
  await expect(toggle).toBeFocused()
  await expect(page.locator('#mobile-menu')).toBeHidden()
})

test('header changes to a dark capsule on scroll and resets at the top', async ({ page }) => {
  const header = page.locator('.site-header')
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/pt')
    await expect(header).not.toHaveClass(/is-scrolled/)
    await expect(header.locator('.brand img')).toHaveAttribute('src', '/media/logo.webp')
    await page.evaluate(() => window.scrollTo(0, 240))
    await expect(header).toHaveClass(/is-scrolled/)
    await expect(header.locator('.brand img')).toHaveAttribute('src', '/media/logo-light.webp')
    await expect.poll(() => header.locator('.brand img').evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)
    await expect.poll(() => header.evaluate(element => getComputedStyle(element).borderRadius)).toBe('999px')
    await expect.poll(() => header.evaluate(element => getComputedStyle(element).backgroundColor)).toBe('rgba(7, 22, 74, 0.96)')
    await page.evaluate(() => window.scrollTo(0, 0))
    await expect(header).not.toHaveClass(/is-scrolled/)
    await expect(header.locator('.brand img')).toHaveAttribute('src', '/media/logo.webp')
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1)
  }
})

test('FAQ groups, keyboard disclosure and the interactive messaging illustration', async ({ page }) => {
  await page.goto('/pt')
  const faq = page.locator('#faq')
  for (const topic of ['Estruturas', 'Aquisição', 'Atendimento']) {
    const trigger = faq.getByRole('button', { name: topic, exact: true })
    await trigger.click()
    await expect(trigger).toHaveAttribute('aria-pressed', 'true')
    const details = faq.locator('details:visible')
    await expect(details).toHaveCount(4)
    await details.first().locator('summary').focus()
    await page.keyboard.press('Enter')
    await expect(details.first().locator('p')).toBeVisible()
    await page.keyboard.press('Enter')
    await expect(details.first().locator('p')).toBeHidden()
  }
  const flow = page.locator('section[aria-labelledby="flow-title"]')
  const finalStage = flow.getByRole('button', { name: /^Cliente\b/ })
  await finalStage.click()
  await expect(finalStage).toHaveAttribute('aria-pressed', 'true')
  await expect(flow.getByText('Mensagem recebida', { exact: true })).toBeVisible()
  await flow.getByRole('button', { name: 'Reproduzir demonstração' }).click()
  await expect(flow.getByRole('button', { name: /^Business Manager/ })).toHaveAttribute('aria-pressed', 'true')
  await flow.getByRole('button', { name: 'Pausar demonstração' }).click()
})

test('language selection persists and takes priority over browser language', async ({ page, context, browser, baseURL }) => {
  await page.goto('/pt')
  await page.getByRole('button', { name: 'Selecionar idioma' }).click()
  await page.getByRole('link', { name: 'English', exact: true }).click()
  await expect(page).toHaveURL(/\/en$/)
  expect((await context.cookies()).find(cookie => cookie.name === 'imperio-language')?.value).toBe('en')
  await page.goto('/')
  await expect(page).toHaveURL(/\/en$/)
  const spanish = await browser.newContext({ locale: 'es-MX', baseURL })
  try {
    const firstVisit = await spanish.newPage()
    await firstVisit.goto('/')
    await expect(firstVisit).toHaveURL(/\/es$/)
  } finally {
    await spanish.close()
  }
})

for (const language of languages) {
  test(`localized contact, footer and privacy in ${language.code}`, async ({ page }) => {
    const failures = checkFailures(page)
    await page.goto('/' + language.code)
    await expect(page.locator('html')).toHaveAttribute('lang', language.lang)
    await page.locator('#inicio').getByRole('button', { name: language.action }).click()
    const dialog = page.getByRole('dialog')
    const contact = dialog.getByRole('link', { name: /WhatsApp/i })
    const url = new URL((await contact.getAttribute('href'))!)
    expect(url.origin + url.pathname).toBe('https://wa.me/5521967730618')
    expect(url.searchParams.get('text')).toMatch({ pt: /^Olá!/, en: /^Hello!/, es: /Hola!/ }[language.code as 'pt' | 'en' | 'es'])
    await page.keyboard.press('Escape')
    const footer = page.getByRole('contentinfo')
    await expect(footer.locator('a[href*="instagram.com/"]')).toHaveAttribute('href', 'https://www.instagram.com/imperiodigital.ads')
    await footer.locator(`a[href="/${language.code}/privacidade"]`).click()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(language.privacy)
    await page.getByRole('button', { name: /preferências de privacidade|privacy preferences|preferencias de privacidad/i }).click()
    await expect(page.getByRole('dialog')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog')).toBeHidden()
    await expectNoOverflow(page)
    expect(failures).toEqual([])
  })
}

test('header links resolve and page metadata and crawling endpoints are reachable', async ({ page, request }) => {
  await page.goto('/pt')
  const hrefs = await page.locator('header nav a[href^="#"]').evaluateAll(links => links.map(a => a.getAttribute('href')!))
  expect(hrefs.length).toBeGreaterThanOrEqual(5)
  for (const href of hrefs) await expect(page.locator(href)).toHaveCount(1)
  await expect(page).toHaveTitle(/Império Digital/i)
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /Business Manager/i)
  await expect(page.locator('meta[property="og:title"]')).toHaveCount(1)
  for (const path of ['/robots.txt', '/sitemap.xml', '/media/favicon.png']) {
    expect((await request.get(path)).ok(), path).toBeTruthy()
  }
  await expect((await request.get('/rota-inexistente-qa')).status()).toBe(404)
})

test('keyword guide is complete, translated and kept out of the menus', async ({ page }) => {
  const failures = checkFailures(page)
  for (const language of languages) {
    await page.goto('/' + language.code)
    await expect(page.locator('header a[href*="/guia"], footer a[href*="/guia"]')).toHaveCount(0)
    await page.goto('/' + language.code + '/guia')
    await expect(page.locator('.imp-guide-body h1')).toBeVisible()
    await expect(page).toHaveTitle(/Business Manager/)
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /BM/)
    await expect(page.locator('.imp-guide-section h2')).toHaveCount(11)
    await expect(page.locator('.imp-guide-card')).toHaveCount(8)
    await expect(page.locator('.imp-guide-card-tags')).toHaveCount(8)
    await expect(page.locator('.imp-guide-categories a')).toHaveCount(productNames.length)
    await expect(page.locator('.imp-guide-terms li')).toHaveCount(20)
    await expect(page.locator('.imp-guide-faq details')).toHaveCount(6)
    await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1)
    await expect(page.locator('.imp-guide-cta-actions a[href^="https://wa.me/5521967730618"]')).toHaveCount(1)
    await expectNoOverflow(page)
  }
  expect(failures).toEqual([])
})
