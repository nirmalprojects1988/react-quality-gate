import { test, expect } from '@playwright/test'

test('user can register successfully', async ({ page }) => {
  await page.goto('/')

  await page.getByLabel('Email').fill('test@test.com')
  await page.getByLabel('Password').fill('123456')

  await page.getByRole('radio', { name: 'Male', exact: true }).check()
  await page.getByLabel('I accept the terms and conditions').check()

  await page.getByRole('button', { name: 'Register' }).click()

  await expect(
    page.getByText('Registration successful')
  ).toBeVisible()
})
