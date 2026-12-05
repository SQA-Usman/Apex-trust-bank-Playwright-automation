import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { validUser } from '../testdata/users.js';

export const test = base.extend({

    authenticatedPage: async ({ page }, use) => {

        await page.goto('/sandbox/banking');

        const loginPage = new LoginPage(page);

        await loginPage.login(validUser.username, validUser.password);
        await expect(page.locator('#welcome-banner')).toContainText('Welcome back, Apex User');

        await use(page);
    }
});

export { expect };