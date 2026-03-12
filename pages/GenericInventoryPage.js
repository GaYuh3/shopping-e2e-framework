// pages/GenericInventoryPage.js
// Reads all selectors from config.selectors.inventory
// Works with any site — no SauceDemo-specific code here.

class GenericInventoryPage {
  constructor(page, config) {
    this.page   = page;
    this.config = config;
    this.sel    = config.selectors.inventory;
  }

  // ── Products ────────────────────────────────────────────────

  async getItemCount() {
    return await this.page.locator(this.sel.itemCard).count();
  }

  async getAllItemNames() {
    return await this.page.locator(this.sel.itemName).allTextContents();
  }

  async getAllItemPrices() {
    const raw = await this.page.locator(this.sel.itemPrice).allTextContents();
    return raw.map(p => parseFloat(p.replace(/[^0-9.]/g, '')));
  }

  // ── Sort ─────────────────────────────────────────────────────

  async sortBy(key) {
    if (!this.config.capabilities.sortProducts) {
      throw new Error(`sortProducts capability is disabled for ${this.config.siteName}`);
    }
    const value = this.config.sortValues[key];
    if (!value) throw new Error(`Sort key "${key}" not defined in config.sortValues`);
    await this.page.locator(this.sel.sortDropdown).selectOption(value);
  }

  // ── Add to Cart ───────────────────────────────────────────────

  async addToCartBackpack() {
    await this.page.locator(this.sel.addToCartBackpack).click();
  }

  async addToCartBikeLight() {
    await this.page.locator(this.sel.addToCartBikeLight).click();
  }

  // ── Cart ──────────────────────────────────────────────────────

  async getCartCount() {
    const badge = this.page.locator(this.sel.cartBadge);
    if (!this.sel.cartBadge) return null;           // site has no badge
    if (await badge.isVisible()) {
      const text = await badge.textContent();
      return parseInt(text.replace(/\D/g, ''));
    }
    return 0;
  }

  async goToCart() {
    await this.page.locator(this.sel.cartLink).click();
  }
}

module.exports = { GenericInventoryPage };
