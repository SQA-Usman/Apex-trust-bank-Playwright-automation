import { BasePage } from "./1_BasePage";
import { PreferencesLocators } from "../locators/PreferencesLocators";

export class PreferencesPage extends BasePage {
    constructor(page) {
        super(page)

        this.locators = PreferencesLocators
    }

    async navigatetoPreferencesPage() {
        await this.page.locator(this.locators.preferencesNavigation).click()
    }

    async updatePhoneNumber(phonenumber) {
        await this.page.locator(this.locators.mobilePhoneField).fill(phonenumber)
        await this.page.locator(this.locators.updateProfileButton).click()
    }

    get profileUpdateSuccessMessage() {
        return this.page.locator(this.locators.profileUpdateSuccessMessage);
    }

    async updatePassword(currentPassword, newPassword, confirmPassword) {
        await this.page.locator(this.locators.currentPasswordField).fill(currentPassword)
        await this.page.locator(this.locators.newPasswordField).fill(newPassword)
        await this.page.locator(this.locators.confirmPasswordField).fill(confirmPassword)
        await this.page.locator(this.locators.updatePasswordButton).click()
    }

    get passwordUpdateMessage() {
        return this.page.locator(this.locators.updatePasswordmessage)
    }

}
