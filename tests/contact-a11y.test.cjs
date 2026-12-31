// Browsertest: Tastaturfokus, Footer-Kontrast und Gliederung im Kontaktbereich (Issue #19).
// Braucht eine laufende App und auffindbare Pakete playwright und axe-core (keine Projektabhängigkeiten):
//   BASE_URL=http://localhost:3000 NODE_PATH=$(npm root -g) node --test tests/contact-a11y.test.cjs
const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const { chromium } = require('playwright')

const BASE_URL = process.env.BASE_URL ?? 'http://localhost:3000'
const MIN_FOCUS_CONTRAST = 3
const MIN_TEXT_CONTRAST = 4.5
const AXE_RULES = [
  'color-contrast', 'heading-order', 'empty-heading', 'page-has-heading-one', 'landmark-one-main',
  'landmark-contentinfo-is-top-level', 'landmark-no-duplicate-contentinfo', 'landmark-main-is-top-level'
]

let browser

before(async () => {
  browser = await chromium.launch()
})

after(async () => {
  await browser?.close()
})

async function openPage(colorScheme, path = '/') {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, colorScheme, reducedMotion: 'reduce' })
  await page.goto(BASE_URL + path, { waitUntil: 'networkidle' })
  return page
}

/** Kontrast zweier CSS-Farben; eine halbtransparente Vorderfarbe wird auf den Hintergrund gerechnet. */
function contrast(page, foreground, background) {
  return page.evaluate(([fg, bg]) => {
    const context = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
    const luminance = (...colors) => {
      for (const color of colors) {
        context.fillStyle = color
        context.fillRect(0, 0, 1, 1)
      }
      const [r, g, b] = [...context.getImageData(0, 0, 1, 1).data].map(value => value / 255)
        .map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4)
      return 0.2126 * r + 0.7152 * g + 0.0722 * b
    }
    const [dark, light] = [luminance(bg), luminance(bg, fg)].sort((a, b) => a - b)
    return (light + 0.05) / (dark + 0.05)
  }, [foreground, background])
}

const readOutline = locator => locator.evaluate((element) => {
  const { outlineStyle, outlineWidth, outlineOffset, outlineColor } = getComputedStyle(element)
  return { outlineStyle, outlineWidth, outlineOffset, outlineColor }
})

/** Tab drücken, bis das Ziel den Fokus hat, dann Übergänge abwarten. */
async function tabTo(page, locator) {
  for (let i = 0; i < 40; i++) {
    await page.keyboard.press('Tab')
    if (await locator.evaluate(element => element === document.activeElement)) {
      await page.waitForTimeout(400)
      return
    }
  }
  assert.fail('Ziel ist mit der Tastatur nicht erreichbar')
}

async function assertFocusRing(page, target, filledButton, surface) {
  assert.equal((await readOutline(target)).outlineStyle, 'none', 'ohne Tastaturfokus kein Rahmen')
  await tabTo(page, target)
  const ring = await readOutline(target)
  await tabTo(page, filledButton)
  assert.deepEqual(ring, await readOutline(filledButton), 'gleicher Rahmen wie beim gefüllten Button')
  assert.equal(ring.outlineStyle, 'solid')
  const background = await surface.evaluate(element => getComputedStyle(element).backgroundColor)
  const ratio = await contrast(page, ring.outlineColor, background)
  assert.ok(ratio >= MIN_FOCUS_CONTRAST, `Fokusrahmen-Kontrast ${ratio.toFixed(2)}`)
}

for (const colorScheme of ['light', 'dark']) {
  test(`#19 ${colorScheme}: „Was ich mache“ zeigt bei Tastaturfokus einen Rahmen`, async () => {
    const page = await openPage(colorScheme)
    const target = page.getByRole('link', { name: 'Was ich mache' })
    await assertFocusRing(page, target, page.locator('header a:text-is("Anfragen")').first(), page.locator('body'))
    await page.close()
  })

  test(`#19 ${colorScheme}: „Abbrechen“ zeigt bei Tastaturfokus einen Rahmen`, async () => {
    const page = await openPage(colorScheme)
    await page.locator('#ablauf').getByText('WhatsApp').click()
    const dialog = page.getByRole('dialog')
    await dialog.waitFor()
    await assertFocusRing(page, dialog.getByRole('button', { name: 'Abbrechen' }), dialog.getByRole('link', { name: 'Bestätigen' }), dialog)
    await page.close()
  })

  test(`#19 ${colorScheme}: unterste Footer-Zeile hat genug Kontrast und bleibt zurückhaltend`, async () => {
    const page = await openPage(colorScheme)
    const footer = page.locator('#kontakt')
    const { color, background, full } = await footer.evaluate((element) => {
      const line = [...element.querySelectorAll('span')].find(span => span.textContent.startsWith('©'))
      const { backgroundColor, color: full } = getComputedStyle(element)
      return { color: getComputedStyle(line).color, background: backgroundColor, full }
    })
    const ratio = await contrast(page, color, background)
    assert.ok(ratio >= MIN_TEXT_CONTRAST, `Kontrast ${ratio.toFixed(2)}`)
    assert.ok(ratio < await contrast(page, full, background) * 0.7, 'deutlich blasser als normaler Footer-Text')
    await page.close()
  })

  test(`#19 ${colorScheme}: axe-core meldet im Kontaktbereich keine Fehler`, async () => {
    const page = await openPage(colorScheme)
    await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') })
    await page.locator('#kontakt').scrollIntoViewIfNeeded()
    const found = await page.evaluate(async (rules) => {
      const { violations } = await window.axe.run(document, { runOnly: { type: 'rule', values: rules } })
      const contact = document.querySelector('#kontakt')
      return violations.flatMap(({ id, nodes }) => nodes
        .filter(({ target }) => contact.contains(document.querySelector(target[0])))
        .map(({ target }) => `${id}: ${target[0]}`))
    }, AXE_RULES)
    assert.deepEqual(found, [])
    await page.close()
  })
}

test('#19 Gliederung: Überschrift im Kontaktbereich und Footer als Seitenfuß', async () => {
  const page = await openPage('light')
  const footer = page.getByRole('contentinfo')
  assert.equal(await footer.count(), 1, 'genau ein Seitenfuß')
  assert.equal(await footer.getAttribute('id'), 'kontakt')
  assert.equal(await page.locator('main').count(), 1, 'genau ein main')
  assert.equal(await page.locator('main footer').count(), 0, 'Footer liegt außerhalb von main')
  const headings = await footer.getByRole('heading').evaluateAll(elements =>
    elements.map(element => [element.tagName, element.textContent.trim()]))
  assert.deepEqual(headings, [['H2', 'Lass uns quatschen über deinen Garten.']])
  await page.close()
})

for (const path of ['/impressum', '/datenschutz']) {
  test(`#19 ${path}: genau ein main um den Rechtstext`, async () => {
    const page = await openPage('light', path)
    assert.equal(await page.locator('main').count(), 1)
    assert.equal(await page.locator('main h1').count(), 1)
    await page.close()
  })
}
