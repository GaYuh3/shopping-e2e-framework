// configs/saucedemo.config.js

module.exports = {
  siteName: 'saucedemo',
  baseURL: 'https://www.saucedemo.com',

  credentials: {
    username: 'standard_user',
    password: 'secret_sauce',
  },

  routes: {
    login:            '/',
    inventory:        '/inventory.html',
    cart:             '/cart.html',
    checkoutStepOne:  '/checkout-step-one.html',
    checkoutStepTwo:  '/checkout-step-two.html',
    checkoutComplete: '/checkout-complete.html',
  },

  selectors: {
    login: {
      username: '[data-test="username"]',
      password: '[data-test="password"]',
      submit:   '[data-test="login-button"]',
      error:    '[data-test="error"]',
    },

    inventory: {
      title:              '[data-test="title"]',
      itemCard:           '.inventory_item',
      itemName:           '[data-test="inventory-item-name"]',
      itemPrice:          '[data-test="inventory-item-price"]',
      sortDropdown:       '[data-test="product-sort-container"]',
      addToCartBackpack:  '[data-test="add-to-cart-sauce-labs-backpack"]',
      addToCartBikeLight: '[data-test="add-to-cart-sauce-labs-bike-light"]',
      cartLink:           '[data-test="shopping-cart-link"]',
      cartBadge:          '[data-test="shopping-cart-badge"]',
    },

    cart: {
      cartItem:         '.cart_item',
      checkout:         '[data-test="checkout"]',
      continueShopping: '[data-test="continue-shopping"]',
      removeBackpack:   '[data-test="remove-sauce-labs-backpack"]',
      removeBikeLight:  '[data-test="remove-sauce-labs-bike-light"]',
    },

    checkout: {
      firstName:     '[data-test="firstName"]',
      lastName:      '[data-test="lastName"]',
      postalCode:    '[data-test="postalCode"]',
      continue:      '[data-test="continue"]',
      finish:        '[data-test="finish"]',
      error:         '[data-test="error"]',
      total:         '[data-test="total-label"]',
      successHeader: '[data-test="complete-header"]',
      backButton:    '[data-test="back-to-products"]',
    },
  },

  testData: {
    firstName:  'Gayathri',
    lastName:   'SB',
    postalCode: '600100',
  },

  sortValues: {
    az:   'az',
    za:   'za',
    lohi: 'lohi',
    hilo: 'hilo',
  },

  capabilities: {
    login:          true,
    addToCart:      true,
    removeFromCart: true,
    sortProducts:   true,
    checkout:       true,
  },
};
