// pages/GenericLoginPage.js
// Reads all selectors from config.selectors.login
//
// UPDATED: supports config.loginViaEnter = true
//   Some sites (e.g. demowebshop) have a broken submit button on Chrome.
//   When loginViaEnter is true, we press Enter on the password field
//   instead of clicking the submit button.

class GenericLoginPage {
  constructor(page, config) {
    this.page   = page;
    this.config = config;
    this.sel    = config.selectors.login;
  }

  async open() {
    await this.page.goto(this.config.routes.login);
    await this.page.waitForLoadState('domcontentloaded');
  }

  async login(username, password) {
    await this.page.locator(this.sel.username).fill(username);
    await this.page.locator(this.sel.password).fill(password);

    if (this.config.loginViaEnter) {
      // Workaround for sites where the submit button is broken on Chrome
      await this.page.locator(this.sel.password).press('Enter');
    } else {
      await this.page.locator(this.sel.submit).click();
    }

    // Wait for navigation to settle after login attempt
    await this.page.waitForLoadState('domcontentloaded');
  }

  async loginWithDefaults() {
    await this.login(
      this.config.credentials.username,
      this.config.credentials.password
    );
  }

  async getErrorText() {
    return await this.page.locator(this.sel.error).textContent();
  }

  async isErrorVisible() {
    return await this.page.locator(this.sel.error).isVisible().catch(() => false);
  }
}

module.exports = { GenericLoginPage };
