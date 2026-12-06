import { expect, test } from '@playwright/test';
import { productCards } from './helpers';

// The product comes from the real API: the test reads it from its card in the list.

test('opens the detail of a product from its card', async ({ page }) => {
  await page.goto('/');
  const card = productCards(page).first();
  await expect(card).toBeVisible();
  const name = (await card.getByRole('heading').textContent()) ?? '';
  const [binomialName, price] = await card.getByRole('paragraph').allTextContents();
  const href = (await card.getByRole('link').getAttribute('href')) ?? '';

  // A click in the middle of the image, not on the name: the whole card is the link.
  const image = await card.locator('img').boundingBox();
  if (!image) throw new Error('The card has no image');
  await page.mouse.click(image.x + image.width / 2, image.y + image.height / 2);

  await expect(page).toHaveURL(href);
  await expect(page).toHaveTitle(`${name} | Dulces Pétalos`);
  await expect(page.getByRole('navigation', { name: 'Migas de pan' })).toContainText(name);
  const product = page.getByRole('article');
  await expect(product.getByRole('heading', { level: 1 })).toHaveText(name);
  await expect(product.getByText(binomialName, { exact: true })).toBeVisible();
  await expect(product.getByText(price, { exact: true })).toBeVisible();
  await expect(product.getByRole('listitem')).toHaveText([
    /^Regar \d+ (vez|veces) por semana$/,
    /^Fertilizar con (nitrógeno|fósforo)$/,
  ]);
  await expect(product.getByRole('button', { name: 'Añadir al carrito' })).toBeVisible();
});

test('goes back to the list from the breadcrumbs and from the logo', async ({ page }) => {
  await page.goto('/');
  const href = (await productCards(page).first().getByRole('link').getAttribute('href')) ?? '';

  await page.goto(href);
  await page
    .getByRole('navigation', { name: 'Migas de pan' })
    .getByRole('link', { name: 'Inicio' })
    .click();

  await expect(page).toHaveURL('/');
  await expect(productCards(page).first()).toBeVisible();

  await page.goto(href);
  await page.getByRole('banner').getByRole('link', { name: 'Dulces Pétalos' }).click();

  await expect(page).toHaveURL('/');
  await expect(productCards(page).first()).toBeVisible();
});

test('answers 404 for a product that does not exist', async ({ page }) => {
  const response = await page.goto('/product/no-existe');

  expect(response?.status()).toBe(404);
  await expect(page).toHaveTitle('Página no encontrada | Dulces Pétalos');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('No encontramos esta página');

  await page.getByRole('link', { name: 'Ver todos los productos' }).click();

  await expect(page).toHaveURL('/');
});
