// Browsertest: Farbe des Logos in der Navigationsleiste, gemessen an den gerenderten Pixeln.
// Braucht eine laufende App und ein auffindbares Playwright (keine Projektabhängigkeit):
//   BASE_URL=http://localhost:3000 NODE_PATH=$(npm root -g) node --test tests/nav-logo.test.cjs
const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const { chromium } = require('playwright')

const BASE_URL = process.env.BASE_URL ?? 'http://localhost:3000'
const LOGO_LINK = 'Stauder Gartenpflege – zur Startseite'
const LOGO_GREEN = [43, 56, 46]
const WHITE = [255, 255, 255]
const VIEWPORTS = { desktop: { width: 1280, height: 800 }, mobil: { width: 375, height: 800 } }
/** Mindestanzahl Pixel, ab der eine Farbe als sichtbar gilt (Logo: 96 × 96 px). */
const MIN_PIXELS = 200
/** Nach dem Intro rückt der Inhalt unter dem Logo noch kurz nach. */
const CONTENT_SETTLES_MS = 800

let browser

before(async () => {
  browser = await chromium.launch()
})

after(async () => {
  await browser?.close()
})

/** Zählt im gerenderten Logo die Pixel je Farbe und liest den Gold-Token aus. */
async function readLogo(colorScheme, viewport) {
  const page = await browser.newPage({ colorScheme, viewport })
  await page.goto(BASE_URL, { waitUntil: 'networkidle' })
  // Das Logo sitzt erst in der Leiste, wenn das Intro durchgescrollt ist.
  await page.mouse.wheel(0, viewport.height)
  await page.waitForFunction(() => !document.documentElement.dataset.logoIntro)
  await page.waitForTimeout(CONTENT_SETTLES_MS)
  const logo = page.getByRole('link', { name: LOGO_LINK })
  const png = (await logo.screenshot()).toString('base64')
  const result = await page.evaluate(async (data) => {
    const toPixels = (width, height, draw) => {
      const canvas = Object.assign(document.createElement('canvas'), { width, height })
      const context = canvas.getContext('2d')
      draw(context)
      return context.getImageData(0, 0, width, height).data
    }
    const image = new Image()
    image.src = `data:image/png;base64,${data}`
    await image.decode()
    const pixels = toPixels(image.width, image.height, context => context.drawImage(image, 0, 0))
    const counts = {}
    for (let i = 0; i < pixels.length; i += 4) {
      const key = pixels.slice(i, i + 3).join()
      counts[key] = (counts[key] ?? 0) + 1
    }
    const sun = toPixels(1, 1, (context) => {
      context.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--color-sun')
      context.fillRect(0, 0, 1, 1)
    })
    return { counts, sun: [...sun.slice(0, 3)] }
  }, png)
  await page.close()
  return { sun: result.sun, count: rgb => result.counts[rgb.join()] ?? 0 }
}

for (const [name, viewport] of Object.entries(VIEWPORTS)) {
  test(`dark, ${name}: Logo ist goldgelb statt weiß`, async () => {
    const { sun, count } = await readLogo('dark', viewport)
    assert.equal(count(WHITE), 0, 'keine weißen Pixel')
    assert.ok(count(sun) >= MIN_PIXELS, `nur ${count(sun)} goldene Pixel`)
  })

  test(`light, ${name}: Logo ist im Primärgrün`, async () => {
    const { sun, count } = await readLogo('light', viewport)
    assert.equal(count(sun), 0, 'keine goldenen Pixel')
    assert.ok(count(LOGO_GREEN) >= MIN_PIXELS, `nur ${count(LOGO_GREEN)} grüne Pixel`)
  })
}
