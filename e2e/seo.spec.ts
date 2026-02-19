import { test, expect } from '@playwright/test';

test.describe('SEO & Meta Tags', () => {
  test('home page should have proper meta tags', async ({ page }) => {
    await page.goto('http://localhost:3000/');
    
    // Check title
    const title = await page.title();
    expect(title).toBeTruthy();
    expect(title.length).toBeGreaterThan(0);
    
    // Check meta description
    const metaDescription = await page.locator('meta[name="description"]').getAttribute('content');
    expect(metaDescription).toBeTruthy();
  });

  test('should have OpenGraph tags', async ({ page }) => {
    await page.goto('http://localhost:3000/');
    
    const ogTitle = await page.locator('meta[property="og:title"]').getAttribute('content');
    const ogDescription = await page.locator('meta[property="og:description"]').getAttribute('content');
    const ogType = await page.locator('meta[property="og:type"]').getAttribute('content');
    
    expect(ogTitle).toBeTruthy();
    expect(ogDescription).toBeTruthy();
    expect(ogType).toBeTruthy();
  });

  test('should have Twitter Card tags', async ({ page }) => {
    await page.goto('http://localhost:3000/');
    
    const twitterCard = await page.locator('meta[name="twitter:card"]').getAttribute('content');
    const twitterTitle = await page.locator('meta[name="twitter:title"]').getAttribute('content');
    
    expect(twitterCard).toBeTruthy();
    expect(twitterTitle).toBeTruthy();
  });

  test('should have canonical URL', async ({ page }) => {
    await page.goto('http://localhost:3000/rules');
    
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    expect(canonical).toBeTruthy();
    expect(canonical).toContain('localhost:3000/rules');
  });

  test('should have JSON-LD schema', async ({ page }) => {
    await page.goto('http://localhost:3000/');
    
    const jsonLd = await page.locator('script[type="application/ld+json"]').count();
    expect(jsonLd).toBeGreaterThan(0);
  });

  test('robots.txt should deny crawlers appropriately', async ({ request }) => {
    const response = await request.get('http://localhost:3000/robots.txt');
    expect(response.status()).toBe(200);
    
    const text = await response.text();
    expect(text).toContain('User-agent');
  });

  test('sitemap.xml should contain pages', async ({ request }) => {
    const response = await request.get('http://localhost:3000/sitemap.xml');
    expect(response.status()).toBe(200);
    
    const text = await response.text();
    expect(text).toContain('<url>');
    expect(text).toContain('</url>');
  });

  test('rules detail page should have proper title', async ({ page }) => {
    await page.goto('http://localhost:3000/rules/agent-architecture-fundamentals');
    
    const title = await page.title();
    expect(title).toBeTruthy();
    expect(title.toLowerCase()).toContain('rule');
  });

  test('all pages should have unique titles', async ({ page }) => {
    const titles = new Set();
    
    const routes = [
      '/',
      '/rules',
      '/skills',
      '/workflows',
      '/agents',
      '/competition',
    ];
    
    for (const route of routes) {
      await page.goto(`http://localhost:3000${route}`);
      const title = await page.title();
      expect(title).toBeTruthy();
      titles.add(title);
    }
    
    // Each page should have a unique title
    expect(titles.size).toBe(routes.length);
  });
});
