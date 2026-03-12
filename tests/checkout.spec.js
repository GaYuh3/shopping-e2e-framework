// tests/checkout.spec.js
const { test, expect } = require('@playwright/test');
const { GenericLoginPage } = require('../pages/GenericLoginPage');
const { GenericInventoryPage } = require('../pages/GenericInventoryPage');
const { GenericCheckoutPage } = require('../pages/GenericCheckoutPage');
const { loadSiteConfig } = require('../utils/siteLoader');
const { getCheckoutDetails } = require('../utils/testData');

const config  = loadSiteConfig();
const details = getCheckoutDetails(config);

// Helper: login, add items, go to cart → returns CheckoutPage
async function setupCart(page, itemCount = 2) {
  const loginPage = new GenericLoginPage(page, config);
  await loginPage.open();
  await loginPage.loginWithDefaults();

  const inventory = new GenericInventoryPage(page, config);
  await inventory.addToCartBackpack();
  if (itemCount > 1) await inventory.addToCartBikeLight();
  await inventory.goToCart();

  return new GenericCheckoutPage(page, config);
}

test.describe(`[${config.siteName}] Checkout`, () => {

  // ── Contract: verify cart items ──────────────────────────────

  test('cart shows added items', async ({ page }) => {
    test.skip(!config.capabilities.addToCart, 'addToCart not supported on this site');
    const checkoutPage = await setupCart(page, 2);
    const count = await checkoutPage.getCartItemCount();
    expect(count).toBeGreaterThan(0);
  });

  // ── Contract: remove item ────────────────────────────────────

  test('removing an item decreases cart count', async ({ page }) => {
    test.skip(!config.capabilities.removeFromCart, 'removeFromCart not supported on this site');
    const checkoutPage = await setupCart(page, 2);
    const before = await checkoutPage.getCartItemCount();
    await checkoutPage.removeBackpack();
    const after = await checkoutPage.getCartItemCount();
    expect(after).toBe(before - 1);
  });

  // ── Contract: full happy path ─────────────────────────────────

  test('happy path — full purchase end-to-end', async ({ page }) => {
    test.skip(!config.capabilities.checkout, 'checkout not supported on this site');
    const checkoutPage = await setupCart(page, 2);

    // Step: click checkout
    await checkoutPage.proceedToCheckout();

    // Step: fill shipping info
    await checkoutPage.fillShippingDetails(
      details.firstName,
      details.lastName,
      details.postalCode
    );
    await checkoutPage.continueCheckout();

    // Step: review total and finish
    const total = await checkoutPage.getOrderTotal();
    if (total !== null) expect(total).toBeGreaterThan(0);

    await checkoutPage.finishOrder();

    // Step: verify order success
    await expect(page).toHaveURL(new RegExp(config.routes.checkoutComplete.replace('.', '\\.')));
    expect(await checkoutPage.isOrderComplete()).toBe(true);
  });

  // ── Contract: form validation ────────────────────────────────

  test('missing first name shows error', async ({ page }) => {
    test.skip(!config.capabilities.checkout, 'checkout not supported on this site');
    test.skip(!config.selectors.checkout.firstName, 'firstName field not configured');
    const checkoutPage = await setupCart(page, 1);
    await checkoutPage.proceedToCheckout();
    await checkoutPage.fillShippingDetails('', details.lastName, details.postalCode);
    await checkoutPage.continueCheckout();
    expect(await checkoutPage.isFormErrorVisible()).toBe(true);
  });

  test('missing last name shows error', async ({ page }) => {
    test.skip(!config.capabilities.checkout, 'checkout not supported on this site');
    test.skip(!config.selectors.checkout.lastName, 'lastName field not configured');
    const checkoutPage = await setupCart(page, 1);
    await checkoutPage.proceedToCheckout();
    await checkoutPage.fillShippingDetails(details.firstName, '', details.postalCode);
    await checkoutPage.continueCheckout();
    expect(await checkoutPage.isFormErrorVisible()).toBe(true);
  });

  test('missing postal code shows error', async ({ page }) => {
    test.skip(!config.capabilities.checkout, 'checkout not supported on this site');
    test.skip(!config.selectors.checkout.postalCode, 'postalCode field not configured');
    const checkoutPage = await setupCart(page, 1);
    await checkoutPage.proceedToCheckout();
    await checkoutPage.fillShippingDetails(details.firstName, details.lastName, '');
    await checkoutPage.continueCheckout();
    expect(await checkoutPage.isFormErrorVisible()).toBe(true);
  });

  // ── Contract: back to products ───────────────────────────────

  test('back button returns to inventory after purchase', async ({ page }) => {
    test.skip(!config.capabilities.checkout, 'checkout not supported on this site');
    test.skip(!config.selectors.checkout.backButton, 'backButton not configured for this site');
    const checkoutPage = await setupCart(page, 1);
    await checkoutPage.proceedToCheckout();
    await checkoutPage.fillShippingDetails(details.firstName, details.lastName, details.postalCode);
    await checkoutPage.continueCheckout();
    await checkoutPage.finishOrder();
    await checkoutPage.backToProducts();
    await expect(page).toHaveURL(new RegExp(config.routes.inventory.replace('.', '\\.')));
  });

});
