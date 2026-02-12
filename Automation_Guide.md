# Cypress POM Framework

Cypress E2E testing framework with Page Object Model pattern.

## Setup

```bash
npm install
```

Configure `.env.test` with your test credentials:

```
baseUrl=your-test-url
email=test@example.com
password=your-password
```

## Run Tests

```bash
npm run cy:open:test      # Open Cypress Test Runner
npm run cy:open:test      # Run all tests headless
npm run cy:test:smoke     # Run smoke tests
npm run cy:test:reg       # Run regression tests
```

## Structure

- `cypress/e2e/` - Test specs
- `cypress/pages/` - Page Object classes
- `cypress/support/` - Commands & utilities
- `cypress/utils/` - Helpers & test data
