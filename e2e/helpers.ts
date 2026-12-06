import { expect, type Locator, type Page } from '@playwright/test';

// What the end-to-end tests look for, by role and accessible name, as a user would find it.

/** The cards of the product list. */
export function productCards(page: Page): Locator {
  return page.getByRole('main').getByRole('article');
}

export function searchBox(page: Page): Locator {
  return page.getByRole('searchbox', { name: 'Buscar por nombre o nombre científico' });
}

/** The hidden status that says what a search found. While the products load there is another
 *  status, the skeleton's, which this one leaves out. Only inside main: with npm run dev, the
 *  Next.js dev tools have a status of their own. */
export function resultsStatus(page: Page): Locator {
  return page.getByRole('main').getByRole('status').filter({ hasNotText: 'Cargando productos' });
}

/** Types a search in the search box and waits until the URL has it. */
export async function search(page: Page, query: string) {
  await searchBox(page).fill(query);
  await expect(page).toHaveURL((url) => url.searchParams.get('q') === query);
}
