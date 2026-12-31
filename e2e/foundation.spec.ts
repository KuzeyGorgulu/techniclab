import { expect, test } from '@playwright/test'

test('translated engine callouts fit the narrow viewport', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 })
  await page.goto('/?mechanism=engine&mode=real')
  for (const [language, shaft] of [
    ['English', 'Output shaft'],
    ['Türkçe', 'Çıkış mili'],
  ]) {
    await page.getByRole('button', { name: language, exact: true }).click()
    await expect(page.locator('.callout').getByRole('button', { name: shaft })).toBeVisible()
    await expect
      .poll(() =>
        page.evaluate(() => {
          const stage = document.querySelector('.stage')!.getBoundingClientRect()
          return Array.from(document.querySelectorAll('.callout button')).every((button) => {
            const box = button.getBoundingClientRect()
            return !box.width || (box.left >= stage.left && box.right <= stage.right)
          })
        }),
      )
      .toBe(true)
  }
})

test('library, persistent preferences and browser navigation', async ({ page, context }) => {
  await page.goto('/')
  const root = page.locator('html')
  await expect(root).toHaveAttribute('lang', 'en')
  await expect(root).toHaveAttribute('data-theme', 'dark')
  await expect(page.getByRole('heading', { name: 'Model library' })).toBeVisible()
  await expect(page.locator('.model-card')).toHaveCount(1)
  await expect(page.locator('.production')).toHaveAttribute('href', 'https://qzeybei.com')
  await expect(page.locator('.placeholder-card')).toContainText('Coming soon')
  await expect(page.locator('.placeholder-card :is(a,button,input)')).toHaveCount(0)
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    await expect(page.locator('.preferences')).toBeInViewport()
  }
  await page.getByRole('button', { name: 'Switch to light theme' }).click()
  await page.getByRole('button', { name: 'Türkçe' }).click()
  const reopened = await context.newPage()
  await reopened.goto('/')
  await expect(reopened.locator('html')).toHaveAttribute('data-theme', 'light')
  await expect(reopened.getByRole('heading', { name: 'Model kütüphanesi' })).toBeVisible()
  await reopened.close()
  await page.getByRole('link', { name: /Ford GT/ }).click()
  await expect(page.getByRole('heading', { name: 'Diferansiyel' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Ayna dişlisi', exact: true })).toBeVisible()
  await page.locator('.library-back').click()
  await expect(page.getByText('Yakında', { exact: true })).toBeVisible()
  await page.goBack()
  await expect(page.locator('canvas')).toHaveCount(1)
  await page.getByRole('button', { name: 'Koyu temaya geç' }).click()
  await page.getByRole('button', { name: 'English' }).click()
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Differential' })).toBeVisible()
  await expect(root).toHaveAttribute('data-theme', 'dark')
})

test('language and theme switches preserve the active experiment and translate its readouts', async ({
  page,
}) => {
  await page.goto('/?m=engine&mode=real')
  await page.getByRole('button', { name: 'Top dead centre', exact: true }).click()
  const stats = page.getByTestId('readings')
  await expect(stats).toContainText('86.7')
  await expect(stats).toContainText('TDC')
  await page.getByLabel('Advance 15°').click()
  await page.getByRole('button', { name: 'Switch to light theme' }).click()
  await page.getByRole('button', { name: 'Türkçe' }).click()
  await expect(page.getByRole('button', { name: 'Üst ölü nokta', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await expect(page.getByLabel('Krank açısı')).toHaveValue('15')
  await expect(stats).toContainText('İniyor')
  await page.getByRole('button', { name: 'English' }).click()
  await expect(stats).toContainText('Falling')
  await page.getByRole('button', { name: 'Sources', exact: true }).click()
  await expect(page.getByRole('dialog')).toContainText('2017 European specifications')
  await page.keyboard.press('Escape')
  for (const name of [
    'Differential',
    'V6 engine',
    'Steering',
    'Suspension',
    'Drivetrain & CV',
    'Rear wing',
    'Chassis',
  ]) {
    await page.locator('nav').getByRole('button', { name, exact: true }).click()
    await expect(page.locator('h1')).toHaveText(name)
    await page.getByRole('tab', { name: 'Learn' }).click()
    await expect(page.locator('article')).toContainText('How does it work?')
    await page.getByRole('tab', { name: 'Build' }).click()
    await expect(page.locator('article')).toContainText('Motion check')
    await page.getByRole('tab', { name: 'Parts' }).click()
    await page.locator('.part').first().click()
    await expect(page.locator('article')).toContainText('Connected parts')
    await expect(page.locator('.lab')).not.toContainText(/[ğĞıİşŞ]/)
  }
})
