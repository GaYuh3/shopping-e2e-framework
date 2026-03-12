// configs/demowebshop.config.js
// Site: https://demowebshop.tricentis.com
// Real selectors verified from community Selenium/Playwright projects targeting this site.
//
// ⚠️  BEFORE RUNNING: Register a free account at https://demowebshop.tricentis.com/register
//     then update credentials.username and credentials.password below.

module.exports = {
  siteName: 'demowebshop',
  baseURL: 'https://demowebshop.tricentis.com',

  credentials: {
    username: 'your@email.com',   // ← replace after registering
    password: 'YourPassword1!',   // ← replace after registering
  },

  routes: {
    login:            '/login',
    inventory:        '/books',          // Books category — stable & always stocked
    cart:             '/cart',
    checkoutStepOne:  '/onepagecheckout',
    checkoutStepTwo:  '/onepagecheckout',
    checkoutComplete: '/checkout/completed',

    // After successful login, demowebshop redirects to '/'
    afterLogin:       '/',
  },

  selectors: {
    login: {
      username: '#Email',
      password: '#Password',
      submit:   '.login-button input[type="submit"]',
      error:    '.validation-summary-errors li',
    },

    inventory: {
      title:       '.page-title h1',
      itemCard:    '.item-box',
      itemName:    '.product-title a',
      itemPrice:   '.prices .price',
      sortDropdown: '#products-orderby',

      // FIX: 'inpuSt' typo corrected to 'input'
      addToCartBackpack:  '.item-box:nth-of-type(1) input[value="Add to cart"]',
      addToCartBikeLight: '.item-box:nth-of-type(2) input[value="Add to cart"]',

      // No modal on demowebshop after add to cart
      addToCartModalClose: null,

      cartLink:  '#topcartlink a',
      cartBadge: '.cart-qty',
    },

    cart: {
      cartItem:         '.cart-item-row',
      checkout:         '#checkout',
      continueShopping: null,
      removeBackpack:   '.remove-btn:first-child',
      removeBikeLight:  null,
    },

    checkout: {
      firstName:  '#BillingNewAddress_FirstName',
      lastName:   '#BillingNewAddress_LastName',
      postalCode: '#BillingNewAddress_ZipPostalCode',
      continue:   '#billing-buttons-container input[value="Continue"]',
      finish:     '.confirm-order-next-step-button',
      error:      '.message-error',
      total:      '.cart-total-right strong',
      successHeader: '.title strong',
      backButton: null,
    },
  },

  testData: {
    firstName:  'Gayathri',
    lastName:   'SB',
    postalCode: '600100',
  },

  sortValues: {
    az:   'Name: A to Z',
    za:   'Name: Z to A',
    lohi: 'Price: Low to High',
    hilo: 'Price: High to Low',
  },

  capabilities: {
    login:          true,
    addToCart:      true,
    removeFromCart: false,  // remove flow is non-standard — skipped
    sortProducts:   true,
    checkout:       true,
  },
};