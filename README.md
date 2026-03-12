# Shopping E2E Framework

A **config-driven, multi-site Playwright regression framework** for e-commerce platforms.

Same test engine. Different config file. Any shopping site.

---

## Architecture

```
shopping-e2e-framework/
│
├── configs/
│   ├── saucedemo.config.js           ← Site 1 (default, fully configured)
│   ├── demowebshop.config.js         ← Site 2 (fill in credentials)
│   └── automationexercise.config.js  ← Site 3 (fill in credentials)
│
├── pages/
│   ├── GenericLoginPage.js           ← reads config.selectors.login
│   ├── GenericInventoryPage.js       ← reads config.selectors.inventory
│   └── GenericCheckoutPage.js        ← reads config.selectors.cart + checkout
│
├── tests/
│   ├── login.spec.js                 ← Login contract tests
│   ├── inventory.spec.js             ← Inventory + sort contract tests
│   └── checkout.spec.js              ← Cart + checkout contract tests
│
├── utils/
│   ├── siteLoader.js                 ← Picks config from SITE env var
│   └── testData.js                   ← Shared test data helpers
│
├── playwright.config.js
└── package.json
```

---

## Setup

```bash
npm install
npx playwright install chromium
```

---

## Running Tests

### Default (SauceDemo)
```bash
npm test
```

### Switch sites
```bash
# Mac / Linux
SITE=saucedemo npx playwright test
SITE=demowebshop npx playwright test
SITE=automationexercise npx playwright test

# Windows CMD
set SITE=demowebshop && npx playwright test

# Windows PowerShell
$env:SITE="demowebshop"; npx playwright test

# Or use the built-in npm scripts (all platforms)
npm run site:saucedemo
npm run site:demowebshop
npm run site:automationexercise
```

### Run specific test files
```bash
SITE=saucedemo npm run test:login
SITE=saucedemo npm run test:inventory
SITE=saucedemo npm run test:checkout
```

---

## Config File Anatomy

```js
module.exports = {
  siteName: 'my-site',
  baseURL:  'https://my-shop.com',

  credentials: {
    username: 'testuser@email.com',
    password: 'password123',
  },

  routes: {
    login:            '/login',
    inventory:        '/products',
    cart:             '/cart',
    checkoutStepOne:  '/checkout/info',
    checkoutStepTwo:  '/checkout/review',
    checkoutComplete: '/checkout/done',
  },

  selectors: {
    login: {
      username: '#email',
      password: '#password',
      submit:   'button[type="submit"]',
      error:    '.error-message',
    },
    inventory: {
      itemCard:           '.product-card',
      itemName:           '.product-title',
      itemPrice:          '.product-price',
      sortDropdown:       'select.sort',
      addToCartBackpack:  '.product:nth-child(1) .add-btn',
      addToCartBikeLight: '.product:nth-child(2) .add-btn',
      cartLink:           '.cart-icon',
      cartBadge:          '.cart-count',
    },
    cart: {
      cartItem:       '.cart-row',
      checkout:       '.checkout-btn',
      removeBackpack: '.remove-btn:nth-child(1)',
      removeBikeLight:'.remove-btn:nth-child(2)',
    },
    checkout: {
      firstName:     'input[name="firstName"]',
      lastName:      'input[name="lastName"]',
      postalCode:    'input[name="zip"]',
      continue:      '.continue-btn',
      finish:        '.place-order-btn',
      error:         '.form-error',
      total:         '.order-total',
      successHeader: '.order-confirmed',
      backButton:    '.back-to-shop',
    },
  },

  testData: {
    firstName:  'Test',
    lastName:   'User',
    postalCode: '10001',
  },

  sortValues: {
    az:   'name-asc',
    za:   'name-desc',
    lohi: 'price-asc',
    hilo: 'price-desc',
  },

  // Disable tests for flows the site does not support
  capabilities: {
    login:          true,
    addToCart:      true,
    removeFromCart: false,   // → those tests auto-skip
    sortProducts:   true,
    checkout:       true,
  },
};
```

---

## Capability Flags

If a site does not support a flow, set it to `false` in `capabilities`.  
Tests check the flag and **auto-skip** — no failures, no manual commenting out.

| Flag             | Controls |
|---|---|
| `login`          | All login tests |
| `addToCart`      | Add to cart + badge tests |
| `removeFromCart` | Remove item tests |
| `sortProducts`   | All 4 sort order tests |
| `checkout`       | Full checkout + validation tests |

---

## Test Contracts

Every site must support these flows to pass the full suite:

| Contract | Tests |
|---|---|
| **Login** | Page loads, valid login, wrong password, empty fields |
| **Inventory** | Product list visible, sort A↔Z, sort price, add items, cart badge |
| **Checkout** | Cart items, remove item, happy path end-to-end, form validation, back button |

---

## Adding a New Site

1. Copy `configs/saucedemo.config.js` → `configs/my-site.config.js`
2. Update `baseURL`, `credentials`, `routes`, `selectors`
3. Set `capabilities` flags for unsupported flows
4. Run: `SITE=my-site npx playwright test`

---

## Resume / Interview Positioning

> Built a config-driven Playwright end-to-end regression framework for e-commerce platforms,
> enabling reuse of the same test engine across multiple shopping websites by externalizing
> selectors, routes, credentials, and test data into per-site config files with capability flags
> that automatically skip unsupported flows.
