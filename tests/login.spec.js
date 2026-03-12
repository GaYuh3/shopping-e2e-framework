// tests/login.spec.js
const { test, expect } = require('@playwright/test');
const { GenericLoginPage } = require('../pages/GenericLoginPage');
const { loadSiteConfig } = require('../utils/siteLoader');

const config = loadSiteConfig();

test.describe(`[${config.siteName}] Login`, () => {

  test.skip(!config.capabilities.login, 'Login capability not enabled for this site');

  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new GenericLoginPage(page, config);
    await loginPage.open();
  });

  // ── Contract: open login page ───────────────────────────────

  test('login page loads — username, password and submit visible', async ({ page }) => {
    await expect(page.locator(config.selectors.login.username)).toBeVisible();
    await expect(page.locator(config.selectors.login.password)).toBeVisible();
    await expect(page.locator(config.selectors.login.submit)).toBeVisible();
  });

  // ── Contract: valid credentials succeed ──────────────────────

  test('valid credentials log in successfully', async ({ page }) => {
    await loginPage.loginWithDefaults();
    await expect(page).toHaveURL(new RegExp(config.routes.inventory.replace('.', '\\.')));
  });

  // ── Contract: detect failure ─────────────────────────────────

  test('wrong password shows error', async ({ page }) => {
    await loginPage.login(config.credentials.username, 'WRONG_PASSWORD_XYZ');
    expect(await loginPage.isErrorVisible()).toBe(true);
  });

  test('empty username shows error', async ({ page }) => {
    await loginPage.login('', config.credentials.password);
    expect(await loginPage.isErrorVisible()).toBe(true);
  });

  test('empty password shows error', async ({ page }) => {
    await loginPage.login(config.credentials.username, '');
    expect(await loginPage.isErrorVisible()).toBe(true);
  });

});
