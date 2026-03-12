// pages/GenericCheckoutPage.js
// Combines Cart + all Checkout steps.
// Reads all selectors from config.selectors.cart and config.selectors.checkout.

class GenericCheckoutPage {
  constructor(page, config) {
    this.page   = page;
    this.config = config;
    this.cart   = config.selectors.cart;
    this.co     = config.selectors.checkout;
  }

  // ── Cart ─────────────────────────────────────────────────────

  async getCartItemCount() {
    return await this.page.locator(this.cart.cartItem).count();
  }

  async removeBackpack() {
    if (!this.config.capabilities.removeFromCart) {
      throw new Error(`removeFromCart capability is disabled for ${this.config.siteName}`);
    }
    await this.page.locator(this.cart.removeBackpack).click();
  }

  async removeBikeLight() {
    if (!this.config.capabilities.removeFromCart) {
      throw new Error(`removeFromCart capability is disabled for ${this.config.siteName}`);
    }
    await this.page.locator(this.cart.removeBikeLight).click();
  }

  async proceedToCheckout() {
    await this.page.locator(this.cart.checkout).click();
  }

  // ── Checkout Step 1: Shipping Info ───────────────────────────

  async fillShippingDetails(firstName, lastName, postalCode) {
    if (this.co.firstName) {
      await this.page.locator(this.co.firstName).fill(firstName);
    }
    if (this.co.lastName) {
      await this.page.locator(this.co.lastName).fill(lastName);
    }
    if (this.co.postalCode) {
      await this.page.locator(this.co.postalCode).fill(postalCode);
    }
  }

  async continueCheckout() {
    await this.page.locator(this.co.continue).click();
  }

  async getFormErrorText() {
    if (!this.co.error) return null;
    return await this.page.locator(this.co.error).textContent();
  }

  async isFormErrorVisible() {
    if (!this.co.error) return false;
    return await this.page.locator(this.co.error).isVisible();
  }

  // ── Checkout Step 2: Review + Finish ─────────────────────────

  async getOrderTotal() {
    if (!this.co.total) return null;
    const text = await this.page.locator(this.co.total).textContent();
    return parseFloat(text.replace(/[^0-9.]/g, ''));
  }

  async finishOrder() {
    await this.page.locator(this.co.finish).click();
  }

  // ── Order Complete ────────────────────────────────────────────

  async isOrderComplete() {
    return await this.page.locator(this.co.successHeader).isVisible();
  }

  async getSuccessHeaderText() {
    return await this.page.locator(this.co.successHeader).textContent();
  }

  async backToProducts() {
    if (!this.co.backButton) return;
    await this.page.locator(this.co.backButton).click();
  }
}

module.exports = { GenericCheckoutPage };
