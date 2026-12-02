import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => localStorage.clear())
  await page.reload()
})

test('completes a real trained-model analysis and saves results', async ({ page }) => {
  await page.getByRole('button', { name: /analyze symptoms/i }).click()
  await expect(page.getByRole('alert')).toHaveText('Please enter at least one symptom')

  await page.getByRole('button', { name: 'sneezing' }).click()
  await page.getByRole('button', { name: 'itchy eyes' }).click()
  await page.getByRole('button', { name: 'runny nose' }).click()
  await page.getByRole('button', { name: /analyze symptoms/i }).click()
  await expect(page.getByText('Analysis complete')).toBeVisible()
  await expect(page.locator('.prediction-row')).toHaveCount(3)
  await expect(page.getByText(/%/).first()).toBeVisible()

  await page.getByRole('button', { name: /save these results/i }).click()
  await expect(page.getByText('Results saved locally')).toBeVisible()
  await page.reload()
  await expect(page.getByText('Results saved locally')).toBeVisible()
  await expect(page.getByText('Seasonal Allergies')).toBeVisible()
  await page.getByRole('button', { name: /keep exploring/i }).click()
  await expect(page.getByRole('heading', { name: 'Tell us how you feel' })).toBeVisible()
  await page.getByRole('button', { name: /saved results/i }).click()
  await expect(page.getByRole('heading', { name: 'Your saved results' })).toBeVisible()
  await expect(page.getByText('Seasonal Allergies')).toBeVisible()
})

test('shows all supported matches while typing a symptom search', async ({ page }) => {
  await page.getByPlaceholder('Search or type a symptom').fill('s')
  await expect(page.getByRole('option', { name: 'sound sensitivity' })).toBeVisible()
  await expect(page.getByRole('option', { name: 'shortness of breath' })).toBeVisible()
})

test('displays the exact prediction failure message', async ({ page }) => {
  await page.route('**/api/predict', async (route) => {
    await route.fulfill({ status: 503, contentType: 'application/json', body: JSON.stringify({ detail: 'Unable to predict conditions at this time' }) })
  })
  await page.getByRole('button', { name: 'sneezing' }).click()
  await page.getByRole('button', { name: /analyze symptoms/i }).click()
  await expect(page.getByRole('alert')).toHaveText('Unable to predict conditions at this time')
})

test('renders the form cleanly on mobile', async ({ page }) => {
  await expect(page.getByRole('heading', { name: /Understand your symptoms/i })).toBeVisible()
  await expect(page.getByPlaceholder('Search or type a symptom')).toBeVisible()
  await expect(page.locator('body')).toHaveCSS('overflow-x', 'visible')
})

