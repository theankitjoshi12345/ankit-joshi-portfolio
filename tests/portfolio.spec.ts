import { expect, test } from '@playwright/test'

test('light first visit, theme persistence, navigation, and mobile menu', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await expect(page.getByRole('heading', { name: /Ankit Joshi/ })).toBeVisible()
  await page.getByRole('button', { name: 'Toggle color theme' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.setViewportSize({ width: 390, height: 844 })
  await page.getByRole('button', { name: 'Open navigation menu' }).click()
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible()
  await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'Projects' }).click()
  await expect(page).toHaveURL(/#projects$/)
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toHaveCount(0)
})

test('layouts fit tested viewport widths and project images load', async ({ page }) => {
  await page.goto('/')
  expect(await page.locator('main > section').evaluateAll(sections => sections.map(section => section.id))).toEqual(['home', 'about', 'projects', 'skills', 'experience', 'education', 'contact'])
  await expect(page.getByRole('img', { name: 'Portrait of Ankit Joshi' })).toBeVisible()
  await page.locator('#education').scrollIntoViewIfNeeded()
  await expect(page.getByRole('img', { name: 'University of Louisiana at Lafayette official logo' })).toBeVisible()
  for (const width of [320, 375, 390, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 })
    expect(await page.evaluate(() => document.documentElement.scrollWidth), `overflow at ${width}px`).toBeLessThanOrEqual(width)
  }
  await page.locator('#projects').scrollIntoViewIfNeeded()
  for (const image of await page.locator('.project-image img').all()) {
    await expect(image).toHaveJSProperty('complete', true)
    expect(await image.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0)
  }
})

test('verified project details open without losing the live demo', async ({ page }) => {
  await page.goto('/')
  const card = page.getByRole('article').filter({ has: page.getByRole('heading', { name: 'Score Companion' }) })
  await card.getByText('Project details').click()
  await expect(card.getByText('My contribution')).toBeVisible()
  await expect(card.getByRole('link', { name: /Live demo/ })).toHaveAttribute('href', 'https://music-companion-513717.web.app')
})

test('reduced motion keeps content and controls available', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Projects worth exploring' })).toBeAttached()
  await page.getByRole('button', { name: 'Pause decorative animation' }).click()
  await expect(page.getByRole('button', { name: 'Play decorative animation' })).toBeVisible()
})
