// utils/testData.js
// Centralised test data helpers.
// Site-specific testData lives in each config — this file has shared generators.

function getCheckoutDetails(config) {
  return {
    firstName:  config.testData.firstName  || 'Test',
    lastName:   config.testData.lastName   || 'User',
    postalCode: config.testData.postalCode || '10001',
  };
}

function getCredentials(config) {
  return {
    username: config.credentials.username,
    password: config.credentials.password,
  };
}

module.exports = { getCheckoutDetails, getCredentials };
