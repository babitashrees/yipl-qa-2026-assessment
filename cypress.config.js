const { defineConfig } = require("cypress");
const dotenv = require("dotenv");
const path = require("path");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      const environment = process.env.CYPRESS_ENV || "test";
      require("dotenv").config({ path: `.env.${environment}` });

      // 1. PUBLIC CONFIG (Sync access via Cypress.expose)
      config.expose = {
        baseUrl: process.env.BASE_URL,
      };

      // 2. SECRETS (Async access via cy.env)
      config.env = {
        email: process.env.EMAIL,
        password: process.env.PASSWORD,
      };
      config.baseUrl = config.expose.baseUrl;
      return config;
    },
  },
});
