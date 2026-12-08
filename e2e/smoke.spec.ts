import { expect, test } from '@playwright/test'

test.describe('portfolio smoke', () => {
  test('home loads with identity and primary CTAs', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1, name: /Brammash Muthuramalingam/i })).toBeVisible()
    await expect(page.getByRole('link', { name: /View case studies/i })).toBeVisible()
    await expect(page.getByRole('link', { name: /Contact|Download resume/i }).first()).toBeVisible()
  })

  test('primary routes render', async ({ page }) => {
    for (const path of [
      '/impact',
      '/experience',
      '/case-studies',
      '/projects',
      '/expertise',
      '/journal',
      '/github',
      '/contact',
    ]) {
      await page.goto(path)
      await expect(page.locator('h1').first()).toBeVisible()
    }
  })

  test('journal search filters posts', async ({ page }) => {
    await page.goto('/journal')
    await page.getByLabel('Search').fill('outbox')
    await expect(page.getByRole('heading', { name: /Outbox \+ per-machine cursors/i })).toBeVisible()
    await expect(page.getByText(/1 article/i)).toBeVisible()
  })

  test('outbox diagram stepper is keyboard operable', async ({ page }) => {
    await page.goto('/case-studies/outbox-cursor-sync')
    const firstStep = page.getByRole('button', { name: /Web ERP/i })
    await expect(firstStep).toBeVisible()
    await firstStep.focus()
    await expect(firstStep).toBeFocused()
    await page.keyboard.press('ArrowDown')
    await expect(page.getByRole('button', { name: /SQL functions/i })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    await page.getByRole('button', { name: /\(a\) Crash before ack/i }).click()
    await expect(page.getByRole('button', { name: /\(a\) Crash before ack/i })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    await page.getByRole('button', { name: /Desktop pull/i }).click()
    await expect(page.getByText(/Cursor unchanged|same changes returned|cursor stays at 100|crashed before ack/i).first()).toBeVisible()
  })
})


