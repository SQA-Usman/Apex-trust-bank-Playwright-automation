import { BasePage } from './1_BasePage.js';
import { AccountSummaryLocators } from '../locators/AccountSummaryLocators.js';

export class AccountSummaryPage extends BasePage{
    constructor(page){
        super(page)

        this.toggleBalanceButton = page.locator(AccountSummaryLocators.toggleBalanceButton)
        this.checkingAccount = page.locator(AccountSummaryLocators.checkingBalance)
        this.savingAccount = page.locator(AccountSummaryLocators.savingBalance)
        this.totalNetworth = page.locator(AccountSummaryLocators.totalNetWorth)
    }
async toggleBalanceVisibility() {
    await this.toggleBalanceButton.click();
}
}