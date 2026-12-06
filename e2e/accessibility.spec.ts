import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { productCards, resultsStatus, search } from './helpers';

// The WCAG 2.2 A and AA rules that axe can check by itself. It doesn't replace the manual review
// of docs/decisions.md: for example, it doesn't check the contrast of borders.
async function expectNoViolations(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    // The Next.js dev tools, which are only there with npm run dev.
    .exclude('nextjs-portal')
    .analyze();

  expect(results.violations).toEqual([]);
}

test('the product list', async ({ page }) => {
  await page.goto('/');
  await expect(productCards(page).first()).toBeVisible();

  await expectNoViolations(page);
});

test('a search without results', async ({ page }) => {
  await page.goto('/');
  await search(page, 'zzzz');
  await expect(resultsStatus(page)).toHaveText('No hay productos que coincidan con «zzzz».');
  // The title arrives a moment after the results: Next.js streams the metadata of each navigation.
  await expect(page).toHaveTitle('Dulces Pétalos');

  await expectNoViolations(page);
});

test('the product detail', async ({ page }) => {
  await page.goto('/');
  const href = (await productCards(page).first().getByRole('link').getAttribute('href')) ?? '';
  await page.goto(href);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

  await expectNoViolations(page);
});

test('the not found page', async ({ page }) => {
  await page.goto('/product/no-existe');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

  await expectNoViolations(page);
});
