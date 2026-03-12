// tests/inventory.spec.js
const { test, expect } = require('@playwright/test');
const { GenericLoginPage } = require('../pages/GenericLoginPage');
const { GenericInventoryPage } = require('../pages/GenericInventoryPage');
const { loadSiteConfig } = require('../utils/siteLoader');

const config = loadSiteConfig();

test.describe(`[${config.siteName}] Inventory`, () => {

  let inventory;

  test.beforeEach(async ({ page }) => {
    const loginPage = new GenericLoginPage(page, config);
    await loginPage.open();
    await loginPage.loginWithDefaults();
    inventory = new GenericInventoryPage(page, config);
  });

  // ── Contract: verify product list loaded ─────────────────────

  test('product list is visible with at least 1 item', async () => {
    const count = await inventory.getItemCount();
    expect(count).toBeGreaterThan(0);
  });

  // ── Contract: sort products ───────────────────────────────────

  test('sort A→Z orders names ascending', async () => {
    test.skip(!config.capabilities.sortProducts, 'sortProducts not supported on this site');
    await inventory.sortBy('az');
    const names = await inventory.getAllItemNames();
    const sorted = [...names].sort((a, b) => a.localeCompare(b));
    expect(names).toEqual(sorted);
  });

  test('sort Z→A orders names descending', async () => {
    test.skip(!config.capabilities.sortProducts, 'sortProducts not supported on this site');
    await inventory.sortBy('za');
    const names = await inventory.getAllItemNames();
    const sorted = [...names].sort((a, b) => b.localeCompare(a));
    expect(names).toEqual(sorted);
  });

  test('sort low→high orders prices ascending', async () => {
    test.skip(!config.capabilities.sortProducts, 'sortProducts not supported on this site');
    await inventory.sortBy('lohi');
    const prices = await inventory.getAllItemPrices();
    for (let i = 1; i < prices.length; i++) {
      expect(prices[i]).toBeGreaterThanOrEqual(prices[i - 1]);
    }
  });

  test('sort high→low orders prices descending', async () => {
    test.skip(!config.capabilities.sortProducts, 'sortProducts not supported on this site');
    await inventory.sortBy('hilo');
    const prices = await inventory.getAllItemPrices();
    for (let i = 1; i < prices.length; i++) {
      expect(prices[i]).toBeLessThanOrEqual(prices[i - 1]);
    }
  });

  // ── Contract: add product + verify badge ─────────────────────

  test('adding first item updates cart badge', async () => {
    test.skip(!config.capabilities.addToCart, 'addToCart not supported on this site');
    await inventory.addToCartBackpack();
    const count = await inventory.getCartCount();
    if (count !== null) {               // null = site has no badge; skip badge assertion
      expect(count).toBe(1);
    }
  });

  test('adding two items updates cart badge correctly', async () => {
    test.skip(!config.capabilities.addToCart, 'addToCart not supported on this site');
    await inventory.addToCartBackpack();
    await inventory.addToCartBikeLight();
    const count = await inventory.getCartCount();
    if (count !== null) {
      expect(count).toBe(2);
    }
  });

  // ── Contract: navigate to cart ───────────────────────────────

  test('cart link navigates to cart page', async () => {
    await inventory.goToCart();
    await expect(inventory.page).toHaveURL(new RegExp(config.routes.cart.replace('.', '\\.')));
  });

});
