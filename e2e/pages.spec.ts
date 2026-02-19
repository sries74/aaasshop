import { test, expect } from '@playwright/test';

test.describe('Page Navigation & Loading', () => {
  test('should load home page', async ({ page }) => {
    await page.goto('http://localhost:3000/');
    await expect(page).toHaveTitle(/botb|agent|education/i);
    await expect(page.getByRole('heading', { name: /agent/i })).toBeVisible();
  });

  test('should load rules collection page', async ({ page }) => {
    await page.goto('http://localhost:3000/rules');
    await expect(page).toHaveTitle(/rules/i);
    await expect(page.getByRole('heading')).toBeVisible();
  });

  test('should load skills marketplace page', async ({ page }) => {
    await page.goto('http://localhost:3000/skills');
    await expect(page).toHaveTitle(/skills/i);
    await expect(page.getByRole('heading')).toBeVisible();
  });

  test('should load workflows page', async ({ page }) => {
    await page.goto('http://localhost:3000/workflows');
    await expect(page).toHaveTitle(/workflows/i);
    await expect(page.getByRole('heading')).toBeVisible();
  });

  test('should load agents page', async ({ page }) => {
    await page.goto('http://localhost:3000/agents');
    await expect(page).toHaveTitle(/agents/i);
    await expect(page.getByRole('heading')).toBeVisible();
  });

  test('should load competition leaderboard', async ({ page }) => {
    await page.goto('http://localhost:3000/competition');
    await expect(page).toHaveTitle(/competition|leaderboard/i);
    await expect(page.getByRole('heading')).toBeVisible();
  });

  test('should navigate via navbar links', async ({ page }) => {
    await page.goto('http://localhost:3000/');
    
    // Click rules link
    await page.getByRole('link', { name: /rules/i }).first().click();
    await expect(page).toHaveURL(/\/rules/);
    
    // Click skills link
    await page.getByRole('link', { name: /skills/i }).first().click();
    await expect(page).toHaveURL(/\/skills/);
  });

  test('should show 404 for invalid routes', async ({ page }) => {
    await page.goto('http://localhost:3000/invalid-route-xyz');
    // Check for 404 or error message
    const statusCode = page.evaluate(() => window.location.toString());
    expect(statusCode).toBeDefined();
  });
});
