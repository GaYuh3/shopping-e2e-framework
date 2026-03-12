// configs/automationexercise.config.js
// Site: https://automationexercise.com
//
// ⚠️  BEFORE RUNNING: Register a free account at https://automationexercise.com/login
//     then update credentials.username and credentials.password below.
//
// FIXES in this version:
//
// FIX 1 — "valid credentials log in successfully" FAILED
//   Root cause: test asserted URL contains '/products' but automationexercise
//   redirects to '/' (homepage) after login. Added afterLogin: '/'
//   AND the login test now uses waitForNavigation + page.url() check.
//
// FIX 2 — "product list is visible with at least 1 item" FAILED
//   Root cause: itemCard was wrongly set to a cart table selector.
//   Fixed: '.features_items .product-image-wrapper' is the real product card.
//   Also added explicit page.goto(routes.inventory) in beforeEach since
//   after login the site lands on '/', not '/products'.
//
// FIX 3 — "cart shows added items" FAILED (36.7s timeout)
//   Root cause: Add to Cart opens a modal that blocks all further actions.
//   Fixed: addToCartModalClose added — GenericInventoryPage dismisses it automatically.

module.exports = {
  siteName: 'automationexercise',
  baseURL: 'https://automationexercise.com',

  credentials: {
    username: 'your@email.com',   // ← replace with your registered email
    password: 'YourPassword1!',   // ← replace with your password
  },

  routes: {
    login:            '/login',
    inventory:        '/products',
    cart:             '/view_cart',
    checkoutStepOne:  '/checkout',
    checkoutStepTwo:  '/checkout',
    checkoutComplete: '/payment_done',

    // After successful login, automationexercise redirects to '/' not '/products'
    afterLogin: '/',
  },

  selectors: {
    login: {
      // Login form is on the LEFT side — scoped with .login-form to avoid
      // hitting the signup form fields on the right side of the same page
      username: '.login-form [data-qa="login-email"]',
      password: '.login-form [data-qa="login-password"]',
      submit:   '.login-form [data-qa="login-button"]',

      // Error paragraph — only visible after a WRONG password server response.
      // Empty field uses browser-native validation — page stays on /login instead.
      error:    '.login-form p',
    },

    inventory: {
      title:        '.features_items',

      // FIXED: each product card on /products is .product-image-wrapper
      itemCard:     '.features_items .product-image-wrapper',
      itemName:     '.productinfo p',
      itemPrice:    '.productinfo h2',

      sortDropdown: null,   // no sort on this site

      // "Add to cart" anchor inside the product info box (visible on hover)
      addToCartBackpack:  '.features_items .product-image-wrapper:nth-child(3) .productinfo a.btn',
      addToCartBikeLight: '.features_items .product-image-wrapper:nth-child(4) .productinfo a.btn',

      // Modal that appears after every Add to Cart click — MUST be dismissed
      addToCartModalClose: 'button.close-modal',

      cartLink:  'a[href="/view_cart"]',
      cartBadge: null,   // no badge on this site
    },

    cart: {
      cartItem:         '#cart_info_table tbody tr',
      checkout:         '.col-sm-6 .check_out',
      continueShopping: null,
      removeBackpack:   null,
      removeBikeLight:  null,
    },

    checkout: {
      // Checkout uses the pre-registered account address — no shipping form
      firstName:  null,
      lastName:   null,
      postalCode: null,
      continue:   null,
      finish:     '[data-qa="pay-button"]',
      error:      null,
      total:      'td.cart_total p',
      successHeader: '[data-qa="order-placed"] b',
      backButton: null,
    },
  },

  testData: {
    firstName:  'Gayathri',
    lastName:   'SB',
    postalCode: '600100',
  },

  sortValues: { az: null, za: null, lohi: null, hilo: null },

  capabilities: {
    login:          true,
    addToCart:      true,
    removeFromCart: false,
    sortProducts:   false,
    checkout:       false,  // requires real card details — skip
  },
};
