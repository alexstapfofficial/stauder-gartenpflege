// Browsertest: Was die Startseite beim Laden überträgt (Hero-Bild, Skript, WhatsApp-Rückfrage).
// Braucht einen Produktions-Build und ein auffindbares Playwright (keine Projektabhängigkeit):
//   BASE_URL=http://localhost:3000 NODE_PATH=$(npm root -g) node --test tests/home-loading.test.cjs
const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const { chromium } = require('playwright')

const BASE_URL = process.env.BASE_URL ?? 'http://localhost:3000'
const MOBILE = { width: 375, height: 812 }
const DESKTOP = { width: 1280, height: 800 }
/** Skript beim Laden, unkomprimiert. Vor der Korrektur (#22) waren es 479 KB. */
const MAX_SCRIPT_KB = 380
const DIALOG_TITLE = 'Weiter zu WhatsApp?'

let browser

before(async () => {
  browser = await chromium.launch()
})

after(async () => {
  await browser?.close()
})

/** Öffnet die Startseite und zeichnet alle Antworten auf. */
async function openHome(options) {
  const context = await browser.newContext(options)
  const page = await context.newPage()
  const responses = []
  page.on('response', response => responses.push(response))
  await page.goto(BASE_URL, { waitUntil: 'networkidle' })
  return { page, responses }
}

function scriptsOf(responses) {
  return responses.filter(response => response.request().resourceType() === 'script')
}

for (const [name, viewport] of Object.entries({ mobil: MOBILE, desktop: DESKTOP })) {
  for (const deviceScaleFactor of [1, 2]) {
    test(`Hero-Bild lädt genau einmal: ${name}, Pixeldichte ${deviceScaleFactor}`, async () => {
      const { page, responses } = await openHome({ viewport, deviceScaleFactor })
      const hero = responses.map(response => response.url()).filter(url => url.includes('/img/hero.webp'))
      assert.equal(hero.length, 1, hero.join('\n'))

      const image = page.getByAltText('Fabian Stauder – Gartenpflege Spessart')
      const { source, shown } = await image.evaluate(el => ({ source: el.currentSrc, shown: el.clientWidth }))
      assert.equal(source, hero[0], 'das vorgeladene Bild wird auch angezeigt')
      const fileWidth = Number(source.match(/s_(\d+)x/)[1])
      assert.ok(fileWidth >= shown * deviceScaleFactor, `${fileWidth} px reichen für ${shown} px`)
    })
  }
}

test('Startseite lädt weniger Skript', async () => {
  const { responses } = await openHome({ viewport: MOBILE })
  const bodies = await Promise.all(scriptsOf(responses).map(response => response.body()))
  const kilobytes = bodies.reduce((sum, body) => sum + body.length, 0) / 1024
  assert.ok(kilobytes <= MAX_SCRIPT_KB, `${Math.round(kilobytes)} KB`)
})

test('WhatsApp-Rückfrage lädt erst beim ersten Klick und öffnet sofort', async () => {
  const { page, responses } = await openHome({ viewport: MOBILE, reducedMotion: 'reduce' })
  const before = scriptsOf(responses).length

  const cta = page.getByRole('link', { name: 'Termin anfragen' }).first()
  await cta.click()
  const dialog = page.getByRole('dialog', { name: DIALOG_TITLE })
  await dialog.waitFor()
  assert.ok(scriptsOf(responses).length > before, 'die Rückfrage wird nachgeladen')

  await dialog.getByRole('button', { name: 'Abbrechen' }).click()
  await dialog.waitFor({ state: 'hidden' })
  assert.ok(await cta.evaluate(el => el === document.activeElement), 'Fokus kehrt zurück')
  await cta.click()
  await dialog.waitFor()
})

test('Lädt die Rückfrage nicht, führt der Klick direkt zu WhatsApp', async () => {
  const { page } = await openHome({ viewport: MOBILE, reducedMotion: 'reduce' })
  await page.route('**/_nuxt/**', route => route.abort())
  await page.route('https://wa.me/**', route => route.fulfill({ body: 'WhatsApp' }))
  await page.getByRole('link', { name: 'Termin anfragen' }).first().click()
  await page.waitForURL('https://wa.me/**', { timeout: 5000 })
})
