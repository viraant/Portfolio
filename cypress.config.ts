import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: "https://saucedemo.com",
    specPattern: "cypress/e2e/**/*.cy.ts",
    setupNodeEvents(on, config) {
      return config;
    },
  },
});
