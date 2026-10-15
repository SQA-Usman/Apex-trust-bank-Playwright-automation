import { BasePage } from './1_BasePage.js';
import { LoginLocators } from '../locators/LoginLocators.js';

export class LoginPage extends BasePage {

    constructor(page) {
        super(page);

        this.username = page.locator(LoginLocators.username);
        this.password = page.locator(LoginLocators.password);
        this.rememberMeCheckbox = page.locator(LoginLocators.rememberMeCheckbox);
        this.loginButton = page.locator(LoginLocators.loginButton);
    }

    async login(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.rememberMeCheckbox.check()
    await this.loginButton.click();
}
}