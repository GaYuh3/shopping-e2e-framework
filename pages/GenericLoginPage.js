// pages/GenericLoginPage.js
// Reads all selectors from config.selectors.login
// Works with any site — no SauceDemo-specific code here.

class GenericLoginPage {
  constructor(page, config) {
    this.page   = page;
    this.config = config;
    this.sel    = config.selectors.login;
  }

  async open() {
    await this.page.goto(this.config.routes.login);
  }

  async login(username, password) {
    await this.page.locator(this.sel.username).fill(username);
    await this.page.locator(this.sel.password).fill(password);
    await this.page.locator(this.sel.submit).click();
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
    return await this.page.locator(this.sel.error).isVisible();
  }
}

module.exports = { GenericLoginPage };
