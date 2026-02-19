# Testing Guide for botb.cloud

## Overview

This project includes comprehensive E2E testing with Playwright. Tests cover authentication, page navigation, API routes, UI/UX, and SEO validation.

## Test Structure

```
e2e/
├── auth.spec.ts          # Authentication flow tests
├── pages.spec.ts         # Page navigation & routing tests
├── api.spec.ts           # API endpoint tests
├── ui.spec.ts            # UI/UX & responsiveness tests
└── seo.spec.ts           # SEO & meta tag tests
```

## Test Coverage

### Authentication Tests (auth.spec.ts)
- Sign-in page loads correctly
- GitHub OAuth button visible
- Session handling and redirects
- Sign-out functionality

### Page Navigation Tests (pages.spec.ts)
- All 8 pages load without errors
- Navigation via navbar works
- Routing is correct
- 404 handling for invalid routes
- Dynamic route handling (e.g., `/rules/[slug]`)

### API Tests (api.spec.ts)
- GET `/api/rules` returns correct data
- GET `/api/skills` returns correct data
- GET `/api/workflows` returns correct data
- GET `/api/agents` returns correct data
- Pagination parameters work
- Filter parameters work
- robots.txt is accessible
- sitemap.xml is accessible

### UI/UX Tests (ui.spec.ts)
- Navbar renders with navigation links
- Footer is visible and accessible
- Dark mode toggle works
- Responsive design on mobile (375x667)
- Responsive design on tablet (768x1024)
- Responsive design on desktop (1920x1080)
- Keyboard accessibility (Tab navigation)
- Heading hierarchy is correct

### SEO Tests (seo.spec.ts)
- Meta tags present (title, description)
- OpenGraph tags present
- Twitter Card tags present
- Canonical URLs set correctly
- JSON-LD schema present
- robots.txt is valid
- sitemap.xml is valid
- Unique page titles
- All pages SEO-optimized

## Setup

### Install Dependencies

```bash
npm install @playwright/test
npm install  # Install all dependencies
```

### Configure Environment

Create `.env.local` from `.env.local.example`:

```bash
cp .env.local.example .env.local
```

Update values as needed (database, secrets, etc.)

### Start Development Server

```bash
npm run dev
```

The dev server will run on `http://localhost:3000`

## Running Tests

### Run All Tests

```bash
npm test
```

### Run Specific Test File

```bash
npm test e2e/auth.spec.ts
npm test e2e/pages.spec.ts
npm test e2e/api.spec.ts
npm test e2e/ui.spec.ts
npm test e2e/seo.spec.ts
```

### Run Tests in UI Mode

```bash
npm run test:ui
```

Interactive mode with visual test runner.

### Debug Tests

```bash
npm run test:debug
```

Step through tests with inspector.

### Run Tests in CI Mode

```bash
CI=true npm test
```

- Retry failed tests 2 times
- Single worker (no parallelization)
- HTML report generated

## Test Reports

After running tests, view the HTML report:

```bash
npx playwright show-report
```

Reports include:
- Test results (pass/fail)
- Screenshots on failure
- Video recordings (if enabled)
- Detailed logs

## Test Browsers

Tests run across multiple browsers:

- **Desktop Chrome**
- **Desktop Firefox**
- **Desktop Safari**
- **Mobile Chrome** (Pixel 5)
- **Mobile Safari** (iPhone 12)

To run tests for specific browser:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
npx playwright test --project="Mobile Chrome"
```

## Performance Testing

Playwright tracks performance metrics:
- Load time
- First Paint
- DOM Content Loaded
- Lighthouse scores (via integrations)

### Lighthouse Integration

For Lighthouse audits, use:

```bash
npm run build
npm run start
npx lighthouse http://localhost:3000 --chrome-flags="--headless"
```

## Continuous Integration

Tests are configured to run in CI environments:

```yaml
# .github/workflows/test.yml
- name: Run E2E tests
  run: npm test
```

## Best Practices

1. **Keep tests isolated** - Each test should be independent
2. **Use semantic selectors** - Prefer `getByRole` over `getByTestId`
3. **Wait for elements** - Let Playwright auto-wait for elements
4. **Test user flows** - Focus on real user interactions
5. **Mock external APIs** - Don't call real APIs in tests
6. **Use fixtures** - Reuse setup/teardown with fixtures

## Debugging

### Common Issues

#### Test Timeout
- Increase timeout: `test.setTimeout(60000)`
- Check if element exists: `page.waitForSelector()`
- Ensure server is running: `npm run dev`

#### Port Already in Use
```bash
lsof -i :3000
kill -9 <PID>
```

#### Authentication Issues
- Ensure `.env.local` is set up correctly
- Check GitHub OAuth app credentials
- Clear browser cache: `PWDEBUG=1 npm test`

### Visual Debugging

Use `page.pause()` in test to stop and inspect:

```typescript
test('example', async ({ page }) => {
  await page.goto('/');
  await page.pause();  // Opens debugger
  // ... rest of test
});
```

## Maintenance

### Update Playwright

```bash
npm install @latest @playwright/test
npx playwright install
```

### Add New Tests

1. Create new `.spec.ts` file in `e2e/`
2. Follow existing patterns
3. Run tests: `npm test`
4. Review report: `npx playwright show-report`

### Update Test Config

Edit `playwright.config.ts`:
- Change timeout
- Add/remove browsers
- Configure reporters
- Set base URL

## Success Criteria

✅ **All tests passing**
✅ **HTML report generated**
✅ **No console errors**
✅ **All pages load < 3s**
✅ **Mobile responsive**
✅ **Accessibility checks pass**
✅ **SEO validation passes**

## Next Steps

1. Run tests: `npm test`
2. Review report: `npx playwright show-report`
3. Fix any failures
4. Commit and push to CI

---

For more info: https://playwright.dev/docs/intro
