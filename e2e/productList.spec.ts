import { expect, test, type Page } from '@playwright/test';
import { productCards, resultsStatus, search, searchBox } from './helpers';

// The products come from the real API, so the tests take the names from the page instead of
// fixing them, and keep working if the catalogue changes.

/** Lowercase and without accents, like the search of the app. */
function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

/** Waits for the results of a search and checks that every product found matches it. */
async function expectEveryProductToMatch(page: Page, query: string) {
  await expect(resultsStatus(page)).toContainText(`«${query}»`);
  // The text of a card has its name and its scientific name.
  const cards = await productCards(page).allTextContents();
  expect(cards.length).toBeGreaterThan(0);
  for (const card of cards) {
    expect(normalize(card)).toContain(normalize(query));
  }
}

async function firstProductName(page: Page): Promise<string> {
  await page.goto('/');
  const card = productCards(page).first();
  await expect(card).toBeVisible();
  return (await card.getByRole('heading').textContent()) ?? '';
}

test('shows the products, and the status says how many there are', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle('Dulces Pétalos');
  await expect(productCards(page).first()).toBeVisible();
  const count = await productCards(page).count();
  expect(count).toBeGreaterThan(1);
  await expect(resultsStatus(page)).toHaveText(`${count} productos`);
});

test('shows 3 products per row on desktop and 1 on mobile', async ({ page, isMobile }) => {
  await page.goto('/');
  await expect(productCards(page).first()).toBeVisible();

  const lefts = await productCards(page).evaluateAll((cards) =>
    cards.map((card) => Math.round(card.getBoundingClientRect().left)),
  );
  expect(new Set(lefts).size).toBe(isMobile ? 1 : 3);
});

test('searches by part of the name and keeps the search in the URL', async ({ page }) => {
  const name = await firstProductName(page);
  const query = name.slice(0, 4);

  await search(page, query);

  await expectEveryProductToMatch(page, query);
  await expect(productCards(page).getByRole('heading', { name, exact: true })).toBeVisible();
});

test('searches by scientific name', async ({ page }) => {
  await page.goto('/');
  const card = productCards(page).last();
  await expect(card).toBeVisible();
  const name = (await card.getByRole('heading').textContent()) ?? '';
  const binomialName = (await card.getByRole('paragraph').first().textContent()) ?? '';

  await search(page, binomialName);

  await expectEveryProductToMatch(page, binomialName);
  await expect(productCards(page).getByRole('heading', { name, exact: true })).toBeVisible();
});

test('says when no product matches, and links back to every product', async ({ page }) => {
  await page.goto('/');
  await expect(productCards(page).first()).toBeVisible();
  const count = await productCards(page).count();

  await search(page, 'zzzz');

  const message = 'No hay productos que coincidan con «zzzz».';
  await expect(resultsStatus(page)).toHaveText(message);
  await expect(page.getByRole('paragraph').filter({ hasText: message })).toBeVisible();
  await expect(productCards(page)).toHaveCount(0);

  await page.getByRole('link', { name: 'Ver todos los productos' }).click();

  await expect(page).toHaveURL('/');
  await expect(searchBox(page)).toHaveValue('');
  await expect(productCards(page)).toHaveCount(count);
});

test('opens a search from the URL', async ({ page }) => {
  const name = await firstProductName(page);

  await page.goto(`/?${new URLSearchParams({ q: name })}`);

  await expect(searchBox(page)).toHaveValue(name);
  await expectEveryProductToMatch(page, name);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  // Only the form: without JavaScript, the results can stay on the skeleton (see
  // docs/decisions.md), so the test doesn't look at the products and types a fixed text.
  test('sends the search to ?q= with the form', async ({ page }) => {
    await page.goto('/');

    await searchBox(page).fill('rosa');
    await searchBox(page).press('Enter');

    await expect(page).toHaveURL((url) => url.searchParams.get('q') === 'rosa');
  });
});
