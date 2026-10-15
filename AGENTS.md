# AGENTS.md

## What this is

Playwright (JS + ESM) e2e suite for the public APX Trust Bank demo at `https://www.playwrightpad.com/` (app under `/sandbox/banking`). There is no local app, no `webServer`, no database to start — tests run against the live site.

## Commands

- **No npm scripts exist** (`package.json` `scripts` is empty). Don't guess `npm test`.
- All: `npx playwright test`
- One file: `npx playwright test tests/Login.spec.js` · one test: `npx playwright test -g "Test Login"`
- Sanity check with no network: `npx playwright test --list`
- Browsers (already installed locally): `npx playwright install --with-deps`
- **PowerShell on this machine blocks the `npx`/`npm` `.ps1` shims** (execution policy). If you get `UnauthorizedAccess` / "cannot be loaded because running scripts is disabled", use `npx.cmd ...` / `npm.cmd ...`, or bypass entirely with `.\node_modules\.bin\playwright.cmd test ...`.
- There is **no lint, typecheck, formatter, or codegen config** in this repo. Don't invent a check step; `// @ts-check` comments are editor-only (no `tsconfig.json`).

## Layout

- `tests/` — the only `testDir` (set in `playwright.config.js`); 5 tests in 3 files.
- `pages/` — page objects (`LoginPage`, `HomePage`, `TransactionPage`).
- `fixtures/authFixture.js` — extended Playwright `test`/`expect`.
- `e2e/example.spec.js` — leftover `npm init playwright` sample hitting `playwright.dev`. It is **outside `testDir`, so it never runs**. Leave it alone unless asked.
- `playwright-report/`, `test-results/` — build artifacts, gitignored; don't commit or hand-edit them.

## Conventions

- **Authenticated specs must import from the fixture**, not from `@playwright/test`:
  `import { test, expect } from '../fixtures/authFixture.js'` and take the `authenticatedPage` arg. That fixture does `page.goto('/sandbox/banking')` + login for you; plain `@playwright/test` gives you a logged-out page.
- Credentials are hardcoded in `pages/loginPage.js` (`apex_user` / `Password123!`) — it's the shared public sandbox, not a secret.
- Page-object names are misspelled on purpose in places (`addBeneficary`, `navigationToTrasfer`, `editBeneficary*`). **Match the existing spelling** — renaming breaks callers.
- Imports are mixed: some use `../pages/loginPage`, others `../pages/transactionPage.js`. Both work because Playwright transpiles test files; package.json is `"type": "module"`.
- `pages/homePage.js` (`resetDatabase`, `signoutUser`, `hideBalance`) is currently used by no spec.

## Config facts that change behavior

- Only the **`chromium` project** is enabled; firefox/webkit/mobile are commented out in `playwright.config.js`.
- `baseURL: 'https://www.playwrightpad.com/'` → always use relative paths (`page.goto('/sandbox/banking')`).
- `fullyParallel: true`; `retries: 2`, `workers: 1`, `forbidOnly` only when `process.env.CI` is set.
- Reporter is `html` → opens/writes `playwright-report/`.

## Testing notes

- Failures are often the external site or sandbox state, not your change. Verify `--list` first, then run a single file. `tests/Login.spec.js` is the quickest real check (~12s when the site is up).
- **Sandbox state is browser-local, not server-shared**: beneficiaries live in `localStorage['apex_beneficiaries']`, balances are in-memory, and the app reseeds defaults (`Alice Smith`, `Bob Jones`, checking $4250 / savings $18400) whenever storage is empty. Every test gets a fresh context, so tests are **isolated and repeatable** — no cross-run cleanup needed, and specs may run in parallel safely.
- **Beneficiary Add and Edit modals share IDs** (`#bene-account`, `#bene-bank`) but never exist in the DOM at the same time — each mounts only while open. Edit mode uses `#edit-bene-nickname` + `#save-bene-changes` (Add uses `#bene-name` + `#save-bene`), and **the account number is `disabled` in edit mode** — it can only be changed by re-adding.
- No success toast appears after saving a beneficiary; assert on the `.bene-list .beneficiary-item` text instead.
- Traces are recorded `on-first-retry` — inspect failures via `npx playwright show-trace` or the HTML report.

## CI

`.github/workflows/playwright.yml` runs on push/PR to `main`/`master`: `npm ci` → `npx playwright install --with-deps` → `npx playwright test`, then uploads `playwright-report/` (30-day retention).
