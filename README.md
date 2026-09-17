# Cypress Typescript E2e tests 

Markdown
#  Cypress E2E Testing Framework with TypeScript

An end-to-end (E2E) automation testing framework built using **Cypress** and **TypeScript**, designed for reliability, scalability, and ease of maintenance.

---

## Project Structure

```text
├── cypress/
│   ├── e2e/            # Test specs/scenarios
│   ├── fixtures/       # Test data sets (JSON)
│   ├── support/        # Custom commands, global hooks, and setup
│   └── tsconfig.json   # TypeScript configuration for tests
├── cypress.config.ts   # Cypress configuration file
├── package.json        # Dependencies and scripts
└── README.md           # Project documentation
```
### Prerequisites
Make sure you have the following installed on your machine:

Node.js (LTS version recommended)

npm, yarn, or pnpm
### Intstallation:
Clone the repository:

Bash
git clone [https://github.com/viraant/AQA-E2E-Cypress-Typescript.git](https://github.com/viraant/AQA-E2E-Cypress-Typescript.git)
cd AQA-E2E-Cypress-Typescript

Install dependencies:

Bash
npm install

### Usage & Running Tests
1. Interactive Mode (Cypress Test Runner)
Opens the Cypress Launchpad UI, allowing you to run tests in real-time browsers.

Bash
npm run cypress:open
or
npx cypress open
2. Headless Mode (CLI)
Runs all tests headlessly in the default configured browser (ideal for CI/CD pipelines).

Bash
npm run cypress:run
or
npx cypress run
