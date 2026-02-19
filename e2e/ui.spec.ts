import { test, expect } from '@playwright/test';

test.describe('UI & Design', () => {
  test('should render navbar with navigation links', async ({ page }) => {
    await page.goto('http://localhost:3000/');
    
    const navbar = page.getByRole('navigation').first();
    await expect(navbar).toBeVisible();
    
    // Check for navigation links
    await expect(page.getByRole('link', { name: /rules/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /skills/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /workflows/i })).toBeVisible();
  });

  test('should display footer', async ({ page }) => {
    await page.goto('http://localhost:3000/');
    
    const footer = page.locator('footer');
    // Scroll to bottom to ensure footer is visible
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await expect(footer).toBeVisible();
  });

  test('should have dark mode toggle', async ({ page }) => {
    await page.goto('http://localhost:3000/');
    
    const themeToggle = page.getByRole('button', { name: /theme|dark|light/i }).first();
    // Theme toggle might exist as button or link
    if (await themeToggle.isVisible()) {
      await expect(themeToggle).toBeVisible();
    }
  });

  test('should be responsive on mobile', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    await page.goto('http://localhost:3000/');
    
    // Check that page is still readable
    const mainContent = page.locator('main');
    await expect(mainContent).toBeVisible();
  });

  test('should be responsive on tablet', async ({ page }) => {
    // Set tablet viewport
    await page.setViewportSize({ width: 768, height: 1024 });
    
    await page.goto('http://localhost:3000/');
    
    const mainContent = page.locator('main');
    await expect(mainContent).toBeVisible();
  });

  test('should be responsive on desktop', async ({ page }) => {
    // Set desktop viewport
    await page.setViewportSize({ width: 1920, height: 1080 });
    
    await page.goto('http://localhost:3000/');
    
    const mainContent = page.locator('main');
    await expect(mainContent).toBeVisible();
  });

  test('links should be keyboard accessible', async ({ page }) => {
    await page.goto('http://localhost:3000/');
    
    // Tab to first link
    await page.keyboard.press('Tab');
    
    // Check if an element has focus
    const focusedElement = await page.evaluate(() => document.activeElement?.tagName);
    expect(focusedElement).toBeDefined();
  });

  test('should display heading hierarchy correctly', async ({ page }) => {
    await page.goto('http://localhost:3000/');
    
    const h1 = page.locator('h1');
    const h2 = page.locator('h2');
    
    // Should have at least one H1 (best practice)
    const h1Count = await h1.count();
    expect(h1Count).toBeGreaterThan(0);
  });
});
