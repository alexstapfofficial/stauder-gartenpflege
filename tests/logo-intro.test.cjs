// Browsertest: Logo-Intro der Startseite (PROJ-2).
// Braucht eine laufende App und ein auffindbares Playwright (keine Projektabhängigkeit):
//   BASE_URL=http://localhost:3000 NODE_PATH=$(npm root -g) node --test tests/logo-intro.test.cjs
const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const { chromium } = require('playwright')

const BASE_URL = process.env.BASE_URL ?? 'http://localhost:3000'
const DESKTOP = { width: 1280, height: 720 }
const PHONE = { width: 390, height: 844 }
const VIEWPORTS = [{ width: 375, height: 600 }, PHONE, DESKTOP, { width: 1440, height: 900 }]
const NAV_LOGO = '.site-logo'
const TRAVELLER = '.logo-intro-traveller'
const MAX_WIDTH_DIFFERENCE = 2
/** Länger als Wachsen (4,2 s) plus Einblenden des Satzes (1,1 s + 2 s). */
const INTRO_TIMEOUT = 15_000

let browser

before(async () => {
  browser = await chromium.launch()
})

after(async () => {
  await browser?.close()
})

/** Öffnet eine Seite und schließt sie nach der Prüfung wieder. */
async function withPage(options, path, check) {
  const page = await browser.newPage(options)
  try {
    await page.goto(new URL(path, BASE_URL).href, { waitUntil: 'networkidle' })
    await check(page)
  } finally {
    await page.close()
  }
}

const introState = page => page.evaluate(() => document.documentElement.dataset.logoIntro ?? null)
const waitForGrown = page => page.waitForSelector(`${TRAVELLER} canvas.invisible`, { state: 'attached', timeout: INTRO_TIMEOUT })
const waitForDone = page => page.waitForFunction(() => !document.documentElement.dataset.logoIntro)

/** Scrollt und wartet, bis die Position ruht (manche Browser scrollen weich). */
async function scrollBy(page, distance) {
  const before = await page.evaluate(() => scrollY)
  await page.mouse.wheel(0, distance)
  await page.waitForFunction(y => scrollY !== y, before)
  await page.evaluate(() => new Promise((resolve) => {
    let last = scrollY
    let still = 0
    const check = () => {
      still = scrollY === last ? still + 1 : 0
      last = scrollY
      if (still >= 4) resolve()
      else requestAnimationFrame(check)
    }
    check()
  }))
}

async function assertDocked(page, viewport) {
  const box = await page.locator(NAV_LOGO).boundingBox()
  const width = await page.evaluate(() => document.documentElement.clientWidth)
  assert.ok(await page.locator(NAV_LOGO).isVisible(), 'Logo der Navigation ist sichtbar')
  assert.deepEqual(box, { x: width / 2 - 48, y: 16, width: 96, height: 96 }, `${viewport.width}px`)
}

/** Sichtbare Breite je Zeile, gemessen an den gerenderten Pixeln. */
async function readLineWidths(page) {
  const widths = []
  for (const line of await page.locator('.name-line').all()) {
    const { x, y, width, height } = await line.boundingBox()
    const clip = { x: x - 10, y: y + height * 0.2, width: width + 20, height: height * 0.6 }
    const png = (await page.screenshot({ clip })).toString('base64')
    widths.push(await page.evaluate(async (data) => {
      const image = new Image()
      image.src = `data:image/png;base64,${data}`
      await image.decode()
      const canvas = Object.assign(document.createElement('canvas'), { width: image.width, height: image.height })
      const context = canvas.getContext('2d')
      context.drawImage(image, 0, 0)
      const pixels = context.getImageData(0, 0, image.width, image.height).data
      let left = image.width
      let right = -1
      for (let i = 0; i < pixels.length; i += 4) {
        if (Math.abs(pixels[i] - pixels[0]) < 90) continue
        const column = (i / 4) % image.width
        left = Math.min(left, column)
        right = Math.max(right, column)
      }
      return right + 1 - left
    }, png))
  }
  return widths
}

test('beide Namenszeilen sind gleich breit, nichts ragt aus dem Bild', async () => {
  await Promise.all(VIEWPORTS.map(viewport => withPage({ viewport }, '/', async (page) => {
    await waitForGrown(page)
    await page.waitForFunction(() => getComputedStyle(document.querySelector('.tagline')).opacity === '1')
    const [first, second] = await readLineWidths(page)
    assert.ok(first > 100, 'Name ist sichtbar')
    assert.ok(Math.abs(first - second) <= MAX_WIDTH_DIFFERENCE, `${viewport.width}px: ${first} gegen ${second}`)

    const boxes = await page.evaluate(() => ['.logo-slot', '.name', '.tagline', '.pin a', '.arrow']
      .map(selector => [...document.querySelectorAll(selector)].map(el => el.getBoundingClientRect()).find(r => r.width))
      .map(({ top, bottom, left, right }) => ({ top, bottom, left, right })))
    boxes.forEach((box, i) => {
      assert.ok(box.left >= 0 && box.right <= viewport.width && box.bottom <= viewport.height, `${viewport.width}px: Element ${i} abgeschnitten`)
      assert.ok(i === 0 || box.top >= boxes[i - 1].bottom, `${viewport.width}px: Element ${i} überlappt`)
    })
  })))
})

for (const viewport of [PHONE, DESKTOP]) {
  test(`${viewport.width}px: Logo folgt dem Scrollen, dockt an und bleibt angedockt`, async () => {
    await withPage({ viewport }, '/', async (page) => {
      await waitForGrown(page)
      const start = await page.locator(TRAVELLER).boundingBox()

      await scrollBy(page, viewport.height * 0.4)
      const underway = await page.locator(TRAVELLER).boundingBox()
      assert.ok(underway.width < start.width && underway.width > 96, 'Logo schrumpft')
      assert.ok(!await page.locator(NAV_LOGO).isVisible(), 'Navigation wartet auf das Logo')

      await scrollBy(page, -viewport.height)
      assert.deepEqual(await page.locator(TRAVELLER).boundingBox(), start, 'zurück zur Ausgangsgröße')

      await scrollBy(page, viewport.height)
      await page.waitForSelector(NAV_LOGO, { state: 'visible' })
      await assertDocked(page, viewport)
      await waitForDone(page)
      // Nach dem Entfernen gleitet der Inhalt noch nach.
      await page.waitForTimeout(800)
      await scrollBy(page, viewport.height)
      await scrollBy(page, -viewport.height * 3)
      await assertDocked(page, viewport)
      assert.equal(await page.evaluate(() => scrollY), 0)
      assert.equal(await page.evaluate(() => document.querySelector('main h1').closest('section').getBoundingClientRect().top), 64, 'Hero beginnt direkt unter der Leiste')
    })
  })
}

test('Entfernen des Intro-Bereichs versetzt den sichtbaren Inhalt nicht', async () => {
  await withPage({ viewport: PHONE }, '/', async (page) => {
    await waitForGrown(page)
    await page.evaluate(() => {
      window.tops = new Set()
      const heading = document.querySelector('#leistungen h2')
      const record = () => {
        if (scrollY >= 2500 || !document.documentElement.dataset.logoIntro) window.tops.add(Math.round(heading.getBoundingClientRect().top))
        requestAnimationFrame(record)
      }
      record()
    })
    await scrollBy(page, 2500)
    await waitForDone(page)
    await page.waitForTimeout(800)
    const tops = await page.evaluate(() => [...window.tops])
    assert.ok(Math.max(...tops) - Math.min(...tops) <= 1, `Positionen: ${tops}`)
  })
})

test('läuft einmal je Besuch, auch beim Einstieg über das Impressum', async () => {
  await withPage({ viewport: DESKTOP }, '/impressum', async (page) => {
    assert.equal(await introState(page), null)
    const home = page.getByRole('link', { name: 'Zurück zur Startseite' })
    await home.click()
    await page.waitForFunction(() => document.documentElement.dataset.logoIntro === 'running')
    await scrollBy(page, DESKTOP.height)
    await waitForDone(page)

    await page.getByRole('link', { name: 'Impressum' }).click()
    await home.click()
    await page.waitForSelector('main h1 >> text=Dein Garten')
    await page.waitForTimeout(300)
    assert.equal(await introState(page), null)
    assert.equal(await page.locator('.logo-intro').count(), 0)
    await assertDocked(page, DESKTOP)
  })
})

test('Neuladen: kein Intro mitten auf der Seite, wieder Intro ganz oben', async () => {
  await withPage({ viewport: DESKTOP }, '/', async (page) => {
    await scrollBy(page, 3000)
    await waitForDone(page)
    await page.waitForTimeout(300)
    const before = await page.evaluate(() => scrollY)
    await page.reload({ waitUntil: 'networkidle' })
    assert.equal(await page.evaluate(() => scrollY), before, 'Position wiederhergestellt')
    assert.equal(await introState(page), null)
    await assertDocked(page, DESKTOP)

    await scrollBy(page, -9000)
    await page.waitForTimeout(500) // WebKit merkt sich die Position verzögert
    await page.reload({ waitUntil: 'networkidle' })
    assert.equal(await introState(page), 'running')
  })
})

const WITHOUT_INTRO = {
  'mit Anker': [{}, '/#kontakt'],
  'bei reduzierter Bewegung': [{ reducedMotion: 'reduce' }, '/'],
  'ohne JavaScript': [{ javaScriptEnabled: false }, '/']
}

for (const [name, [options, path]] of Object.entries(WITHOUT_INTRO)) {
  test(`kein Intro ${name}`, async () => {
    await withPage({ viewport: DESKTOP, ...options }, path, async (page) => {
      assert.ok(!await page.locator('.logo-intro').isVisible())
      await assertDocked(page, DESKTOP)
      assert.equal(await page.locator('h1').count(), 1)
      if (path.includes('#')) assert.ok(await page.locator('#kontakt').evaluate(el => el.getBoundingClientRect().top < innerHeight))
    })
  })
}
