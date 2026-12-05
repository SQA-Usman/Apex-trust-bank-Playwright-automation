# AGENTS.md

## Project

This is a JavaScript ES module Playwright end-to-end suite for the public APX Trust Bank demo at `https://www.playwrightpad.com/`, with the banking app at `/sandbox/banking`. There is no local application, server, or database in this repository; tests target the live demo.

## Repository layout

- `tests/` — 10 Playwright spec files across Account Summary, Card Control, Customer Support, Funds Transfer, Loan Center, Login, and Preferences. The source currently declares 25 test cases, including data-driven cases. The Preferences and Customer Support spec files are present but currently contain no test declarations.
- `pages/` — page objects: `BasePage`, `LoginPage`, `AccountSummaryPage`, `CardsControlPage`, `CustomerSupportPage`, `FundsTransferPage`, `LoanCenterPage`, and `PrefrencesPage`.
- `locators/` — selectors grouped by feature.
- `fixtures/` — `authFixture.js` extends Playwright's test with an `authenticatedPage` fixture.
- `testdata/` — reusable user/beneficiary data, loan application cases, and EMI calculator cases.
- `utils/` — loan status and EMI calculation helpers.
- `playwright.config.js` — Playwright test configuration.
- `Jenkinsfile` — Jenkins pipeline.
- `.github/workflows/playwright.yml` — GitHub Actions pipeline.
- `playwright-report/` and `test-results/` — generated report and test artifacts; do not hand-edit or commit these outputs.
- `.playwright-mcp/` — browser snapshot artifacts; these are not Playwright test specs.

## Commands and dependencies

`package.json` defines one npm script: `test: playwright test`.

- Run all tests: `npm test` or `npx playwright test`
- List discovered tests without running them: `npx playwright test --list`
- Run one spec: `npx playwright test tests/Login/Login.spec.js`
- Run tests matching a title: `npx playwright test -g "User can login"`
- Install dependencies: `npm ci`
- Install Chromium: `npx playwright install chromium`
- Install Playwright browsers and Linux dependencies (as in GitHub Actions): `npx playwright install --with-deps`

PowerShell may block the `npm`/`npx` `.ps1` shims under the machine's execution policy. If that happens, use `npm.cmd`/`npx.cmd` or `.\node_modules\.bin\playwright.cmd` with the same Playwright arguments.

## Current test discovery issue

The EMI spec at `tests/LoanCenter/EMICalculator.spec.js` imports `utils/EMICalculator.spec.js`, but the helper currently present is `utils/emiCalculations.js`. As a result, `npx playwright test --list` currently errors while loading the spec and reports 0 discovered tests. Fixing the import is necessary before relying on test discovery or running the suite. The 25-case count above is based on the current spec declarations and data arrays, not a successful Playwright listing.

## Page Object Model

- `pages/1_BasePage.js` exports `BasePage`, which stores the Playwright `page`.
- `pages/LoginPage.js` exports `LoginPage` for login form interactions.
- `pages/AccountSummaryPage.js` exports `AccountSummaryPage` for balance visibility and summary locators.
- `pages/CardsControlPage.js` exports `CardControlPage` for card controls and limit actions.
- `pages/CustomerSupportPage.js` exports `CustomerSupportPage` for support interactions.
- `pages/FundsTrasnferPage.js` exports `FundsTransferPage` for transfers and beneficiary operations.
- `pages/LoanCenterPage.js` exports `LoanCenterPage` for EMI calculations and loan applications.
- `pages/PrefrencesPage.js` exports `PrefrencesPage` for profile/password preference interactions.

Some page objects extend `BasePage` and others do not. Existing filenames and method names include misspellings such as `FundsTrasnferPage`, `PrefrencesPage`, and beneficiary method names. Preserve those spellings when editing callers unless performing a coordinated rename.

## Fixtures and test data

- Authenticated feature specs should import `test` and `expect` from `fixtures/authFixture.js` and use its `authenticatedPage` fixture. It navigates to `/sandbox/banking` and logs in using `validUser` from `testdata/users.js`.
- Login specs use Playwright's base `page` fixture because they test authentication itself.
- `testdata/users.js` contains demo credentials, beneficiary details, and account beneficiary choices.
- `testdata/loanApplications.js` and `testdata/calculateEMI.js` provide data-driven loan scenarios.
- `utils/getExpectedLoanStatus` and `utils/emiCalculations.js` contain calculation helpers.
- `utils/emiCalculations.js` is a helper module, not a test file, despite the stale import noted above.

## Playwright configuration

- `testDir` is `./tests`; only the `chromium` project is enabled.
- Base URL is `https://www.playwrightpad.com/`; navigate using relative paths such as `page.goto('/sandbox/banking')`.
- `fullyParallel` is enabled. Locally, Playwright chooses its default worker count; when `CI` is set, there is one worker, two retries, and `forbidOnly` is enabled.
- Reporters are `list` and `html`. The HTML report is written to `playwright-report/` and is not opened automatically.
- Screenshots are captured on failure; traces use `retain-on-failure`.
- There is no configured `webServer`.

## CI pipelines

### Jenkins

`Jenkinsfile` uses `agent any` and the Jenkins NodeJS tool named `NodeJS-22`. It checks out source, prints Node and npm versions, runs `npm ci`, installs Chromium with `npx playwright install chromium`, and runs `npm test`. The post-build section archives `playwright-report/**` and `test-results/**` and publishes `playwright-report/index.html` through the Jenkins HTML Publisher plugin. The agent must support the pipeline's `bat` steps; Jenkins must have the named NodeJS tool configured and the HTML Publisher plugin available.

### GitHub Actions

`.github/workflows/playwright.yml` runs on pushes and pull requests targeting `main` or `master`. It uses `ubuntu-latest`, configures Node.js `22.15.1`, runs `npm ci`, installs Playwright browsers and Linux dependencies with `npx playwright install --with-deps`, and runs `npx playwright test`. It uploads `playwright-report/` as an artifact for 30 days when the workflow is not cancelled.

## Maintenance notes

- Keep test data in `testdata/` and pure expected-value calculations in `utils/`.
- The demo is external, so availability or behavior changes can cause failures independently of repository changes.
- The project does not configure linting, formatting, or type checking. Do not assume such commands exist.
