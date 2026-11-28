import { expect, test } from '@playwright/test';

test('local workspace supports navigation, practice creation, notes, and timer controls', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Good morning, Alex' })).toBeVisible();

  await page.getByRole('button', { name: 'My Courses' }).click();
  await expect(page.getByRole('heading', { name: 'My courses' })).toBeVisible();
  await page.getByRole('button', { name: 'Practice', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Practice', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'New practice task' }).click();
  await page.getByLabel('Task title').fill('E2E practice task');
  await page.getByRole('button', { name: 'Add task' }).click();
  await expect(page.getByText('E2E practice task')).toBeVisible();
  await page.getByRole('button', { name: 'Create assessment' }).first().click();
  await page.getByLabel('Title').fill('E2E quiz');
  await page.getByLabel('Question or front').fill('What is 2 + 2?');
  await page.getByLabel('Options (comma separated)').fill('3, 4');
  await page.getByLabel('Correct answer').fill('4');
  await page.getByRole('button', { name: 'Create assessment', exact: true }).last().click();
  await expect(page.getByText('E2E quiz')).toBeVisible();
  await page.getByRole('button', { name: /E2E quiz/ }).click();
  await page.getByRole('radio', { name: '4' }).check();
  await page.getByRole('button', { name: 'Submit attempt' }).click();
  await expect(page.getByText('100%', { exact: true }).first()).toBeVisible();

  await page.getByRole('button', { name: 'Learning Planner' }).click();
  await expect(page.getByRole('heading', { name: 'Learning planner' })).toBeVisible();
  await page.getByRole('button', { name: 'Start', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Pause' })).toBeVisible();

  await page.getByRole('button', { name: 'Notes' }).click();
  await page.getByRole('heading', { name: 'Notes' }).waitFor();
  await page.getByRole('button', { name: 'New note' }).click();
  await page.getByPlaceholder('Untitled note').fill('E2E note');
  await page.getByRole('button', { name: 'Save note' }).click();
  await expect(page.getByText('E2E note')).toBeVisible();

  await page.getByRole('button', { name: 'Resource Library' }).click();
  await page.getByRole('button', { name: 'Search library' }).click();
  await expect(page.locator('header .search input')).toBeFocused();

  await page.getByRole('button', { name: 'Analytics' }).click();
  await expect(page.getByRole('heading', { name: 'Analytics', exact: true })).toBeVisible();
  await expect(page.getByText('Actual learning activity from the last 30 days.')).toBeVisible();
});
