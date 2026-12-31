// Browsertest: Abschnittslinks der Kopfleiste und mobiles Menü (#17).
// Braucht eine laufende App und ein auffindbares Playwright (keine Projektabhängigkeit):
//   BASE_URL=http://localhost:3000 NODE_PATH=$(npm root -g) node --test tests/nav-menu.test.cjs
const { describe, test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const { chromium } = require('playwright')

const BASE_URL = process.env.BASE_URL ?? 'http://localhost:3000'
const DESKTOP = { width: 1280, height: 800 }
const PHONE = { width: 375, height: 800 }
const LANDSCAPE = { width: 812, height: 375 }
const NAV_HEIGHT = 64
/** Großzügig: Mehrere Browser zugleich scrollen auf kleinen Rechnern langsam. */
const JUMP_TIMEOUT = 15_000
/** Bis Scrollen und Nachrücken des Inhalts nach einem Sprung ruhen. */
const SETTLE_MS = 1000
const SECTIONS = {
  'Leistungen': 'leistungen',
  'Über mich': 'ueber-mich',
  'Ablauf': 'ablauf',
  'Galerie': 'galerie',
  'Einzugsgebiet': 'einzugsgebiet',
  'Anfragen': 'kontakt'
}

let browser

before(async () => {
  browser = await chromium.launch()
})

after(async () => {
  await browser?.close()
})

/** Öffnet eine Seite und schließt sie nach der Prüfung wieder. */
async function withPage(viewport, path, check) {
  const page = await browser.newPage({ viewport })
  try {
    await page.goto(new URL(path, BASE_URL).href, { waitUntil: 'networkidle' })
    await check(page)
  } finally {
    await page.close()
  }
}

const toggle = page => page.getByRole('button', { name: /^Menü (öffnen|schließen)$/ })
const menu = page => page.getByRole('navigation', { name: 'Hauptmenü' })
const isOpen = page => toggle(page).getAttribute('aria-expanded').then(value => value === 'true')
const urlOf = page => page.evaluate(() => location.pathname + location.hash)

async function clickHeaderLink(page, label) {
  if (await toggle(page).isVisible()) await toggle(page).click()
  await page.locator('header').getByRole('link', { name: label, exact: true }).click()
}

/** Der Abschnitt beginnt direkt unter der Leiste oder das Seitenende ist erreicht. */
async function assertAtSection(page, id) {
  await page.waitForFunction(({ id, nav }) => {
    const top = document.getElementById(id)?.getBoundingClientRect().top
    const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2
    return top !== undefined && scrollY > 0 && (Math.abs(top - nav) <= 2 || (atEnd && top > nav && top < innerHeight))
  }, { id, nav: NAV_HEIGHT }, { timeout: JUMP_TIMEOUT })
}

for (const viewport of [PHONE, DESKTOP]) {
  describe(`${viewport.width}px`, { concurrency: 3 }, () => {
    for (const path of ['/impressum', '/datenschutz']) {
      for (const [label, id] of Object.entries(SECTIONS)) {
        test(`${path}: „${label}“ öffnet den Abschnitt der Startseite, Zurück die Rechtsseite`, async () => {
          await withPage(viewport, path, async (page) => {
            // Je nach Server mit oder ohne Schrägstrich am Ende
            const legalUrl = await urlOf(page)
            await clickHeaderLink(page, label)
            await page.waitForURL(url => url.pathname === '/' && url.hash === `#${id}`, { timeout: JUMP_TIMEOUT })
            await assertAtSection(page, id)
            assert.equal(await page.evaluate(() => document.documentElement.dataset.logoIntro ?? null), null, 'kein Logo-Intro')
            assert.ok(await page.locator('.site-logo').isVisible(), 'Leiste ist fertig')

            await page.goBack()
            await page.waitForSelector('.legal-prose')
            assert.equal(await urlOf(page), legalUrl)
          })
        })
      }
    }

    test('Startseite: Links springen weiterhin zum Abschnitt', async () => {
      await withPage(viewport, '/', async (page) => {
        for (const [label, id] of Object.entries(SECTIONS)) {
          await clickHeaderLink(page, label)
          await assertAtSection(page, id)
          assert.equal(await urlOf(page), `/#${id}`)
          // Nach dem ersten Klick entfällt noch der Intro-Bereich
          await page.waitForTimeout(SETTLE_MS)
        }
      })
    })
  })
}

describe('Mobiles Menü', { concurrency: 3 }, () => {
  for (const path of ['/', '/impressum']) {
    test(`Querformat, ${path}: alle Einträge lassen sich im Menü heranscrollen`, async () => {
      await withPage(LANDSCAPE, path, async (page) => {
        await toggle(page).click()
        await page.mouse.move(200, 250)
        await page.mouse.wheel(0, 1000)
        await page.waitForTimeout(400)
        const box = await page.locator('header').getByRole('link', { name: 'Anfragen' }).last().boundingBox()
        assert.ok(box.y + box.height <= LANDSCAPE.height, `„Anfragen“ endet bei ${box.y + box.height}px`)
        assert.equal(await page.evaluate(() => scrollY), 0, 'die Seite dahinter bleibt stehen')
      })
    })
  }

  test('ist benannt und mit dem Menüsymbol verknüpft', async () => {
    await withPage(PHONE, '/impressum', async (page) => {
      await toggle(page).click()
      assert.equal(await menu(page).count(), 1)
      assert.equal(await toggle(page).getAttribute('aria-controls'), await menu(page).getAttribute('id'))
    })
  })

  test('Escape schließt und gibt den Fokus ans Menüsymbol zurück', async () => {
    await withPage(PHONE, '/impressum', async (page) => {
      await toggle(page).click()
      await page.keyboard.press('Tab')
      await page.keyboard.press('Escape')
      assert.equal(await isOpen(page), false)
      assert.ok(await toggle(page).evaluate(el => el === document.activeElement))
    })
  })

  test('ein Klick daneben schließt, ein Klick ins Menü nicht', async () => {
    await withPage(PHONE, '/impressum', async (page) => {
      await toggle(page).click()
      await page.mouse.click(300, 130)
      assert.equal(await isOpen(page), true, 'Klick auf freie Fläche im Menü')
      await page.mouse.click(300, 700)
      assert.equal(await isOpen(page), false, 'Klick auf den Seiteninhalt')
      await toggle(page).click()
      await page.mouse.click(100, 30)
      assert.equal(await isOpen(page), false, 'Klick auf die freie Leiste')
    })
  })

  test('Tab führt vom Menüsymbol durch alle Einträge', async () => {
    await withPage(PHONE, '/impressum', async (page) => {
      await toggle(page).focus()
      await page.keyboard.press('Enter')
      const reached = []
      for (let i = 0; i < 7; i++) {
        await page.keyboard.press('Tab')
        reached.push(await page.evaluate(() => document.activeElement.textContent.trim()))
      }
      assert.deepEqual(reached, [...Object.keys(SECTIONS).slice(0, 5), '0160 · 9460 5341', 'Anfragen'])
    })
  })
})
