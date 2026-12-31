// Browsertest: einheitlicher Eckenradius von Karten und Bildern (PROJ-3).
// Braucht eine laufende App und ein auffindbares Playwright (keine Projektabhängigkeit):
//   BASE_URL=http://localhost:3000 NODE_PATH=$(npm root -g) node --test tests/card-radius.test.cjs
const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const { chromium } = require('playwright')

const BASE_URL = process.env.BASE_URL ?? 'http://localhost:3000'
const DESKTOP_MIN = 1024
const CARD = [16, 16, 16, 16]

let browser

before(async () => {
  browser = await chromium.launch()
})

after(async () => {
  await browser?.close()
})

/** Sichtbare Radien je Ecke in px (oben links, oben rechts, unten rechts, unten links),
 *  also nach der Verkleinerung, die der Browser bei zu großen Werten vornimmt. */
function readRadii(locator) {
  return locator.evaluateAll(elements => elements.map((element) => {
    const style = getComputedStyle(element)
    const [tl, tr, br, bl] = ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft']
      .map(corner => parseFloat(style[`border${corner}Radius`]))
    const { offsetWidth: width, offsetHeight: height } = element
    const scale = Math.min(1, width / (tl + tr), width / (bl + br), height / (tl + bl), height / (tr + br))
    return [tl, tr, br, bl].map(radius => Math.round(radius * scale * 10) / 10)
  }))
}

for (const width of [375, 768, 1280]) {
  for (const colorScheme of ['light', 'dark']) {
    test(`PROJ-3 ${width} px, ${colorScheme}: Karten und Bilder haben 16 px`, async () => {
      const page = await browser.newPage({ viewport: { width, height: 900 }, colorScheme, reducedMotion: 'reduce' })
      await page.goto(BASE_URL, { waitUntil: 'load' })

      const imageFrame = src => page.locator(`div:has(> img[src*="${src}"])`)
      assert.deepEqual(await readRadii(page.locator('#leistungen .bg-panel')), [CARD], 'AK-1')
      assert.deepEqual(await readRadii(page.locator('#ablauf .bg-band')), [CARD], 'AK-2')
      assert.deepEqual(await readRadii(imageFrame('fabian.webp')), [CARD], 'AK-3')
      assert.equal(await page.locator('#ueber-mich img').count(), 1, 'Porträt ohne Logo-Sticker')
      assert.deepEqual(await readRadii(imageFrame('map.webp')), [CARD], 'AK-4')

      const gallery = await readRadii(page.locator('[data-gallery-item]'))
      assert.ok(gallery.length > 0)
      assert.deepEqual(gallery, gallery.map(() => CARD), 'AK-5')

      assert.deepEqual(await readRadii(page.locator('#kontakt')), [[16, 16, 0, 0]], 'AK-6')

      const arch = width >= DESKTOP_MIN ? 160 : 144
      assert.deepEqual(await readRadii(imageFrame('hero.webp')), [[arch, arch, 16, 16]], 'AK-7')

      const floatCard = page.locator('div.absolute:has(> span:text-is("Ohne Chemie"))')
      assert.equal(await floatCard.isVisible(), width >= DESKTOP_MIN)
      if (width >= DESKTOP_MIN) assert.deepEqual(await readRadii(floatCard), [CARD], 'AK-8')
      await page.close()
    })

    test(`PROJ-3 ${width} px, ${colorScheme}: WhatsApp-Rückfrage und Info-Boxen haben 16 px`, async () => {
      const page = await browser.newPage({ viewport: { width, height: 900 }, colorScheme, reducedMotion: 'reduce' })
      await page.goto(BASE_URL, { waitUntil: 'networkidle' })
      await page.locator('#ablauf').getByText('WhatsApp').click()
      const dialog = page.getByRole('dialog')
      await dialog.waitFor()
      assert.deepEqual(await readRadii(dialog), [CARD], 'AK-9')

      await page.goto(`${BASE_URL}/datenschutz`, { waitUntil: 'load' })
      const boxes = await readRadii(page.locator('ul.m-elements, ul.glossary'))
      assert.ok(boxes.length > 0)
      assert.deepEqual(boxes, boxes.map(() => CARD), 'AK-10')
      await page.close()
    })
  }
}
