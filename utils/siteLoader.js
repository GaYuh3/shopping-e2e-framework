// utils/siteLoader.js
// Resolves which site config to load.
// Priority: SITE env var → default 'saucedemo'
//
// Usage:
//   SITE=saucedemo npx playwright test
//   SITE=demowebshop npx playwright test
//   SITE=automationexercise npx playwright test

const path = require('path');

function loadSiteConfig() {
  const site = process.env.SITE || 'saucedemo';
  const configPath = path.join(__dirname, '..', 'configs', `${site}.config.js`);

  try {
    const config = require(configPath);
    console.log(`\n📋 Site: ${config.siteName} | URL: ${config.baseURL}\n`);
    return config;
  } catch (e) {
    const available = ['saucedemo', 'demowebshop', 'automationexercise'];
    throw new Error(
      `Config not found for SITE="${site}".\n` +
      `Available configs: ${available.join(', ')}\n` +
      `Example: SITE=saucedemo npx playwright test`
    );
  }
}

module.exports = { loadSiteConfig };
