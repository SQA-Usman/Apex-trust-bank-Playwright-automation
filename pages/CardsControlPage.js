import { BasePage } from './1_BasePage';
import { expect } from '@playwright/test';
import { cardControlLocators } from '../locators/CardControlLocators';

export class CardControlPage extends BasePage {
    constructor(page) {
        super(page)

        this.locators = cardControlLocators
    }

    async cardPageNavigation() {
        await this.page.locator(this.locators.cardControlNavigation).click()
    }

    async freezeCard(enable) {
        const currentStatus = await this.page.locator(this.locators.cardStatus).textContent()

        if (enable && currentStatus.includes('Active')) {
            await this.page.locator(this.locators.freezeToggle).click()
        }

        if (!enable && currentStatus.includes('Locked')) {
            await this.page.locator(this.locators.freezeToggle).click()
        }
    }
    async verifyCardStatus(expectedStatus) {
        await expect(this.page.locator(this.locators.cardStatus)).toHaveText(expectedStatus)
    }

    async setDailyPurchaseLimit(amount) {
        const slider = this.page.locator(this.locators.limitSlider);

        const currentValue = Number(await slider.inputValue());
        const step = Number(await slider.getAttribute('step')) || 1;
        const difference = (amount - currentValue) / step;

        const key = difference > 0 ? 'ArrowRight' : 'ArrowLeft';

        for (let i = 0; i < Math.abs(difference); i++) {
            await slider.press(key);
        }
    }

    async verifyDailyLimitPurchase(amount) {
        await expect(this.page.locator(this.locators.dailyPurchaseLimit)).toHaveText(`$${amount}`)
    }

    async saveDailyPurchaseLimit() {
        await this.page.locator(this.locators.saveLimits).click()
    }

    async validateLimitSuccessMessage() {
        await expect(this.page.locator(this.locators.limitSuccessMessage)).toHaveText('Limits updated successfully')
    }

    async setInternationalUsage(enabled) {
        const toggle = await this.page.locator(this.locators.internationalToggle)

        const isChecked = await toggle.isChecked()

        if (isChecked !== enabled) {
            await toggle.locator('..').click();
        }
    }

    async clickSaveSettings() {
        await this.page.locator(this.locators.saveCardSettings).click()
    }

    async replaceCard(reason) {
        await this.page.locator(this.locators.replaceCard).click()
        await this.page.locator(this.locators.replaceReason).selectOption(reason)
        await this.page.locator(this.locators.confirmReplacement).click()
    }

    async replaceCardSuccessMessage(){
        await expect(this.page.locator(this.locators.replaceCardSuccessMessage)).toHaveText('A new card has been ordered. Delivery in 3-5 business days.')
    }
}