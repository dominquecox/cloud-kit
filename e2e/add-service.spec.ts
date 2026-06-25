import { test, expect } from '@playwright/test'

test.describe('Add Service flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('opens the modal when Add service is clicked', async ({ page }) => {
    await page.getByTestId('add-service-btn').click()
    await expect(page.getByRole('dialog', { name: 'Add cloud service' })).toBeVisible()
  })

  test('completes full add-service flow and shows new card', async ({ page }) => {
    await page.getByTestId('add-service-btn').click()

    // Step 1: select Compute
    await page.getByTestId('type-option-compute').click()
    await expect(page.getByRole('radio', { name: /compute/i })).toHaveAttribute('aria-checked', 'true')
    await page.getByTestId('next-step-btn').click()

    // Step 2: enter name and pick region
    await page.getByTestId('service-name-input').fill('e2e-test-server')
    await page.getByRole('radio', { name: 'us-west-2' }).click()
    await page.getByTestId('next-step-btn').click()

    // Step 3: review
    await expect(page.getByText('e2e-test-server')).toBeVisible()
    await expect(page.getByText('Compute')).toBeVisible()
    await page.getByTestId('confirm-add-btn').click()

    // Modal closed, new card in grid
    await expect(page.getByRole('dialog')).not.toBeVisible()
    await expect(page.getByText('e2e-test-server')).toBeVisible()
  })

  test('shows validation error when name is empty', async ({ page }) => {
    await page.getByTestId('add-service-btn').click()
    await page.getByTestId('type-option-storage').click()
    await page.getByTestId('next-step-btn').click()
    // Try to proceed without a name
    await page.getByTestId('next-step-btn').click()
    await expect(page.getByRole('alert')).toContainText('Service name is required')
  })

  test('closes on Cancel', async ({ page }) => {
    await page.getByTestId('add-service-btn').click()
    await expect(page.getByRole('dialog')).toBeVisible()
    await page.getByRole('button', { name: 'Cancel' }).click()
    await expect(page.getByRole('dialog')).not.toBeVisible()
  })
})
