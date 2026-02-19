import { test, expect } from '@playwright/test';

test.describe('API Routes', () => {
  test('GET /api/rules should return rules data', async ({ request }) => {
    const response = await request.get('http://localhost:3000/api/rules');
    expect(response.status()).toBe(200);
    
    const json = await response.json();
    expect(json).toHaveProperty('data');
    expect(Array.isArray(json.data)).toBe(true);
  });

  test('GET /api/skills should return skills data', async ({ request }) => {
    const response = await request.get('http://localhost:3000/api/skills');
    expect(response.status()).toBe(200);
    
    const json = await response.json();
    expect(json).toHaveProperty('data');
    expect(Array.isArray(json.data)).toBe(true);
  });

  test('GET /api/workflows should return workflows data', async ({ request }) => {
    const response = await request.get('http://localhost:3000/api/workflows');
    expect(response.status()).toBe(200);
    
    const json = await response.json();
    expect(json).toHaveProperty('data');
    expect(Array.isArray(json.data)).toBe(true);
  });

  test('GET /api/agents should return agents data', async ({ request }) => {
    const response = await request.get('http://localhost:3000/api/agents');
    expect(response.status()).toBe(200);
    
    const json = await response.json();
    expect(json).toHaveProperty('data');
    expect(Array.isArray(json.data)).toBe(true);
  });

  test('GET /api/rules with pagination should work', async ({ request }) => {
    const response = await request.get('http://localhost:3000/api/rules?page=1&limit=10');
    expect(response.status()).toBe(200);
    
    const json = await response.json();
    expect(json).toHaveProperty('data');
    expect(json).toHaveProperty('pagination');
  });

  test('GET /api/skills with filter should work', async ({ request }) => {
    const response = await request.get('http://localhost:3000/api/skills?category=openClaw');
    expect(response.status()).toBe(200);
    
    const json = await response.json();
    expect(Array.isArray(json.data)).toBe(true);
  });

  test('robots.txt should be accessible', async ({ request }) => {
    const response = await request.get('http://localhost:3000/robots.txt');
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('text/plain');
  });

  test('sitemap.xml should be accessible', async ({ request }) => {
    const response = await request.get('http://localhost:3000/sitemap.xml');
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('xml');
  });
});
