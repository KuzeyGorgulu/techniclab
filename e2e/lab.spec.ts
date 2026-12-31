import { expect, test, type Page, type Locator } from '@playwright/test'
import { mkdirSync, writeFileSync } from 'node:fs'

const ids = ['differential', 'engine', 'steering', 'suspension', 'drivetrain', 'wing', 'chassis']
const dest = 'evidence'
const issues: string[] = []
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('techniclab.language', 'tr'))
  mkdirSync(dest, { recursive: true })
  issues.length = 0
  page.on('console', (msg) => {
    if (msg.type() === 'error') issues.push(msg.text())
  })
  page.on('pageerror', (err) => issues.push(err.message))
  page.on('request', (req) => {
    if (/^https?:/.test(req.url()) && !req.url().startsWith('http://127.0.0.1:4173/'))
      issues.push('Unexpected external request ' + req.url())
  })
})
test.afterEach(() => expect(issues).toEqual([]))
async function ready(page: Page, id: string) {
  await page.waitForFunction((id) => window.labInfo?.id === id, id)
  await frames(page)
}
async function frames(page: Page, count = 2) {
  await page.evaluate(
    (count) =>
      new Promise<void>((resolve) => {
        function tick() {
          if (count-- <= 0) resolve()
          else requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      }),
    count,
  )
}
async function choose(page: Page, id: string) {
  await page.locator('[data-id="' + id + '"]').click()
  await ready(page, id)
  await expect(page.locator('canvas')).toHaveCount(1)
}
async function range(el: Locator, n: number) {
  await el.evaluate((node, n) => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(node, String(n))
    node.dispatchEvent(new Event('input', { bubbles: true }))
  }, n)
}
async function checkLayout(page: Page) {
  const size = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth - innerWidth,
    metrics: Array.from(document.querySelectorAll('.stats div')).map((e) => e.scrollWidth - e.clientWidth),
    text: document.body.innerText,
  }))
  expect(size.overflow).toBeLessThanOrEqual(0)
  expect(size.text).not.toMatch(/NaN|Infinity|undefined/)
  return size.metrics
}
test('controls, part selection, URL limits and both modes', async ({ page }) => {
  await page.goto('/?mechanism=oops&phase=NaN&explode=500')
  await ready(page, 'differential')
  await expect(page.getByRole('slider', { name: 'Patlatma', exact: true })).toHaveValue('100')
  await page.getByLabel('Birleştir').click()
  await expect(page.getByTestId('readings')).toContainText('120')
  const phase = page.locator('.phase input')
  await expect(phase).toHaveValue('0')
  await page.getByRole('button', { name: 'Kaynaklar', exact: true }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  for (const id of ids) {
    await choose(page, id)
    await expect(page.locator('[aria-current=true]')).toHaveAttribute('data-id', id)
    await page.locator('.speeds button').last().click()
    await page.locator('.play').click()
    await page.waitForFunction(() => document.querySelector<HTMLInputElement>('.phase input')?.value !== '0')
    await page.getByLabel('Duraklat', { exact: true }).click()
    const reading = await phase.inputValue()
    await frames(page)
    expect(await phase.inputValue()).toBe(reading)
    await page.getByLabel('Oynat', { exact: true }).click()
    await range(phase, 90)
    await expect(page.getByLabel('Oynat', { exact: true })).toBeVisible()
    await expect(phase).toHaveValue('90')
    await page.getByLabel('15° ilerle').click()
    await expect(phase).toHaveValue('105')
    await page.locator('.modes button').last().click()
    await expect(phase).toHaveValue('105')
    await expect(page.locator('.heading')).toContainText('Temsili gerçek')
    await frames(page)
    await page.locator('.modes button').first().click()
    const input = page.locator('.parameter input').first()
    const before = await input.inputValue()
    await input.press(before === (await input.getAttribute('min')) ? 'End' : 'Home')
    await expect(input).not.toHaveValue(before)
    const preset = page.locator('.presets button').last()
    await preset.click()
    await expect(preset).toHaveAttribute('aria-pressed', 'true')
    await page.getByLabel('Patlatılmış görünüm').click()
    await range(page.getByRole('slider', { name: 'Patlatma', exact: true }), 54)
    await expect(page.locator('.explode')).toContainText('geçici')
    await page.getByLabel('Sıfırla', { exact: true }).click()
    await expect(phase).toHaveValue('0')
    await expect(page.locator('.explode')).toHaveCount(0)
    await expect(page.locator('.parameter input').first()).toHaveValue(before)
    await frames(page)
    await page.locator('.callout button[tabindex="0"]').first().click({ timeout: 4000 })
    await expect(page.locator('article h3')).toBeVisible()
    await expect(page.locator('.part[aria-pressed=true]')).toHaveCount(1)
    await page.getByRole('tab', { name: 'Öğren' }).click()
    await expect(page.locator('article h4')).toHaveCount(7)
    await page.getByRole('tab', { name: 'Yapım' }).click()
    await expect(page.locator('article li')).not.toHaveCount(0)
    await page.getByRole('tab', { name: 'Kontrol' }).click()
    await checkLayout(page)
  }
})
test('mesh click and reversible settings', async ({ page }) => {
  await page.goto('/?mechanism=differential&mode=real&phase=180&explode=0.6')
  await ready(page, 'differential')
  await expect(page.locator('.phase input')).toHaveValue('180')
  await expect(page.locator('.explode input')).toHaveValue('60')
  await page.getByLabel('Sıfırla', { exact: true }).click()
  await page.getByLabel('Parça etiketleri').click()
  await page.getByLabel('Izgara', { exact: true }).click()
  await page.locator('canvas').click({ position: { x: 540, y: 378 } })
  await expect(page.locator('article h3')).toBeVisible()
  await choose(page, 'engine')
  await expect(page.locator('.marker')).toHaveCount(0)
  await expect(page.getByLabel('Izgara', { exact: true })).toHaveAttribute('aria-pressed', 'false')
  await expect(page.locator('.modes button').last()).toHaveAttribute('aria-pressed', 'true')
  await page.getByLabel('Parça etiketleri').click()
  await expect(page.locator('.marker button').first()).toBeVisible()
})
test('no WebGL fallback', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
      value: function (type: string, ...args: unknown[]) {
        if (type.startsWith('webgl')) return null
        return Reflect.apply(original, this, [type, ...args])
      },
    })
  })
  await page.goto('/?model=ford-gt')
  await expect(page.locator('.fallback')).toContainText('WebGL 2')
  await page.getByRole('tab', { name: 'Öğren' }).click()
  await expect(page.locator('article')).toBeVisible()
})
test('direct manipulation, saved experiments and engineering readouts', async ({ page }) => {
  await page.goto('/?mechanism=engine&mode=real')
  await ready(page, 'engine')
  const stats = page.getByTestId('readings')
  const phase = page.locator('.phase input')
  await page.getByRole('button', { name: 'Üst ölü nokta', exact: true }).click()
  await expect(stats).toContainText('86,7')
  await range(phase, 180)
  await expect(stats).toContainText('AÖN')
  await expect(stats).toContainText('0,0')
  await page.getByLabel('Patlatılmış görünüm').click()
  await choose(page, 'wing')
  await page.getByRole('button', { name: 'V-Max', exact: true }).click()
  await expect(stats).toContainText('1,30')
  await range(page.getByLabel('Temsili kanat açısı'), 60)
  await expect(page.getByLabel('Oynat', { exact: true })).toBeVisible()
  await expect(stats).toContainText('Direnç indeksi')
  await choose(page, 'engine')
  await expect(phase).toHaveValue('180')
  await expect(page.locator('.explode input')).toHaveValue('65')
  await expect(stats).toContainText('0,0')
  await choose(page, 'suspension')
  await page.locator('.presets').getByRole('button', { name: 'Statik yük', exact: true }).click()
  await expect(stats).toContainText('40,0')
  await range(page.getByLabel('Eşdeğer yay sertliği'), 40)
  await expect(stats).toContainText('20,0')
  await choose(page, 'differential')
  await page.locator('.modes button').first().click()
  await page.getByRole('button', { name: 'Tek teker sabit', exact: true }).click()
  await expect(stats).toContainText('200')
  await page.getByRole('button', { name: 'Taşıyıcı sabit', exact: true }).click()
  await expect(stats).toContainText('-75')
  await range(phase, 90)
  await expect(page.locator('.play')).toHaveAttribute('aria-label', 'Oynat')
})
test('phone controls stay usable while the panel scrolls', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/?mechanism=chassis')
  await ready(page, 'chassis')
  await expect(page.locator('[data-id="chassis"]')).toBeInViewport({ ratio: 0.9 })
  await page.getByRole('button', { name: 'Yük yolu', exact: true }).click()
  await page.getByRole('tab', { name: 'Yapım' }).click()
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  await expect(page.locator('canvas')).toBeInViewport({ ratio: 0.9 })
  await expect(page.locator('article p').last()).toBeInViewport()
  await checkLayout(page)
})
test('renderer memory stabilizes after warm-up and five full cycles', async ({ page }) => {
  await page.goto('/?model=ford-gt')
  await ready(page, 'differential')
  await page.getByLabel('Parça etiketleri').click()
  const samples = []
  for (let round = 0; round <= 5; round++) {
    for (const id of [...ids.slice(1), 'differential']) await choose(page, id)
    await frames(page, 4)
    await page.evaluate(
      () => new Promise<void>((resolve) => requestIdleCallback(() => resolve(), { timeout: 1500 })),
    )
    const info = await page.evaluate(() => ({ ...window.labInfo! }))
    samples.push(info)
    console.log('cycle', round, info?.geometries, info?.textures)
    writeFileSync(dest + '/memory.json', JSON.stringify(samples, null, 2))
  }
  for (const metric of ['geometries', 'textures'] as const) {
    for (const sample of samples.slice(1)) expect(sample[metric]).toBeLessThanOrEqual(samples[0][metric])
  }
})
test('visual matrix', async ({ page }) => {
  test.setTimeout(600_000)
  const notes: Record<string, unknown> = {}
  await page.goto('/?model=ford-gt')
  await ready(page, 'differential')
  for (const id of ids) {
    await choose(page, id)
    mkdirSync(dest + '/' + id, { recursive: true })
    const save = async (name: string) => {
      await frames(page)
      const metrics = await checkLayout(page)
      const labels = await page.evaluate(() => {
        const boxes = Array.from(document.querySelectorAll('.callout button, .explode')).map((b) => ({
          name: b.textContent,
          r: b.getBoundingClientRect(),
        }))
        const bounds = document.querySelector('.stage')!.getBoundingClientRect()
        const alerts: string[] = []
        for (const [i, a] of boxes.entries()) {
          if (a.r.left < 0 || a.r.right > bounds.right || a.r.top < bounds.top || a.r.bottom > bounds.bottom)
            alerts.push('outside ' + a.name)
          for (const b of boxes.slice(i + 1))
            if (a.r.left < b.r.right && a.r.right > b.r.left && a.r.top < b.r.bottom && a.r.bottom > b.r.top)
              alerts.push(a.name + ' / ' + b.name)
        }
        return alerts
      })
      if (labels.length || metrics.some((m) => m > 1)) notes[id + '/' + name] = { metrics, labels }
      await page.screenshot({ path: dest + '/' + id + '/' + name + '.png' })
    }
    for (const [i, mode] of ['technic', 'real'].entries()) {
      await page.locator('.modes button').nth(i).click()
      await page.getByLabel('Sıfırla', { exact: true }).click()
      for (const phase of [0, 90, 180, 270]) {
        await range(page.locator('.phase input'), phase)
        await save(mode + '-' + phase)
      }
      await range(page.locator('.phase input'), 0)
      await page.getByLabel('Patlatılmış görünüm').click()
      await save(mode + '-exploded')
      await page.setViewportSize({ width: 390, height: 844 })
      await page.evaluate(() => window.scrollTo(0, 0))
      await save(mode + '-mobile-exploded')
      await page.getByLabel('Birleştir').click()
      await save(mode + '-mobile')
      await page.setViewportSize({ width: 1440, height: 900 })
    }
    console.log('captured', id)
    writeFileSync(dest + '/layout.json', JSON.stringify(notes, null, 2))
  }
  expect(notes).toEqual({})
})
