import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { validUser } from '../../testdata/users.js';
import { invalidUser } from '../../testdata/users.js';


test.describe("Test Login Functionality", () => {

    let loginPage;

    test.beforeEach(async ({page}) => {
        await page.goto('/sandbox/banking');
        loginPage = new LoginPage(page);

    });


test('User can login with valid credentials', async ({ page }) => {

    await loginPage.login(validUser.username, validUser.password);

    await expect(page.locator('#welcome-banner')).toContainText('Welcome back, Apex User')
});

test('User cannot login with invalid credentials', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await page.goto('/sandbox/banking');

    await loginPage.login(invalidUser.username, invalidUser.password);

    await expect(page.getByText('Invalid username or password')).toBeVisible()
});

});