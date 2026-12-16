import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage.js';

async function addFromCatalogCard(page, name) {
  const card = page
    .locator('article, li, div')
    .filter({ has: page.getByText(name, { exact: true }) })
    .filter({ has: page.getByRole('button', { name: 'Add to cart' }) })
    .last();

  await card.getByRole('button', { name: 'Add to cart' }).click();
}

test.beforeEach(async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
});

test('Задание 1', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await model.addProduct('Red Lipstick');
  await page.getByRole('link', { name: /^Cart/i }).click();

  await expect(model.getProductRow('Red Lipstick')).toBeVisible();
  // END
});

test('Задание 2', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await model.open();

  await expect(page).toHaveURL(/\/cart$/);
  await expect(page.getByRole('link', { name: 'Continue shopping' })).toBeVisible();
  // END
});

test('Задание 3', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await addFromCatalogCard(page, 'Red Lipstick');
  await addFromCatalogCard(page, 'Apple');

  await model.open();

  await expect(model.getProductRow('Red Lipstick')).toBeVisible();
  await expect(model.getProductRow('Apple')).toBeVisible();

  await model.removeProduct('Red Lipstick');

  await expect(model.getProductRow('Red Lipstick')).toBeHidden();
  await expect(model.getProductRow('Apple')).toBeVisible();
  // END
});

test('Задание 4', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await addFromCatalogCard(page, 'Red Lipstick');
  await addFromCatalogCard(page, 'Apple');

  await model.open();

  await expect(model.getProductRow('Red Lipstick')).toBeVisible();
  await expect(model.getProductRow('Apple')).toBeVisible();

  await model.clear();

  await expect(model.getProductRow('Red Lipstick')).toBeHidden();
  await expect(model.getProductRow('Apple')).toBeHidden();
  // END
});
