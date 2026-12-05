import { BasePage } from './1_BasePage';
import { expect } from '@playwright/test';
import { FundsTransferLocaters } from '../locators/FundsTransferLocators.js';

export class FundsTransferPage extends BasePage {
    constructor(page) {
        super(page)
        
        this.locators = FundsTransferLocaters;

    }

    async navigateToFundsTransfer() {
        await this.page.locator(this.locators.fundsTransferNavigation).click()
    }

    async transferBetweenAccounts(fromAccount, toAccount, amount) {
        await this.page.locator(this.locators.senderAccount).selectOption(fromAccount);
        await this.page.locator(this.locators.receiverAccount).selectOption(toAccount);
        await this.page.locator(this.locators.transferAmount).fill(amount);
        await this.page.locator(this.locators.executeTransferButton).click();
    }

    async verifyTransferSuccessMessage(message) {
        await expect(
            this.page.locator(this.locators.transferSuccessMessage)).toContainText(message);
    }

    async externalWireTransfer(wiretrasnfer, beneficary, amount) {
        await this.page.locator(this.locators.transactionType).selectOption(wiretrasnfer)
        await this.page.locator(this.locators.selectBeneficary).selectOption(beneficary)
        await this.page.locator(this.locators.transferAmount).fill(amount)
        await this.page.locator(this.locators.executeTransferButton).click()
        await this.verifyTransferOTP()
    }

    async verifyTransferOTP() {
        const otpLocator = await this.page.locator(this.locators.otpCode)

        await otpLocator.waitFor({ state: 'visible' });
        const otp = await otpLocator.textContent()

        await this.page.locator(this.locators.enterOTP).fill(otp)

        await this.page.locator(this.locators.submitOTP).click()
    }

    async addBenificary(name, accountNumber, bank) {
        await this.page.locator(this.locators.addNewBeneficary).click()
        await this.page.locator(this.locators.beneficaryName).fill(name)
        await this.page.locator(this.locators.beneficaryAccount).fill(accountNumber)
        await this.page.locator(this.locators.beneficaryBank).selectOption(bank)
        await this.page.locator(this.locators.saveBeneficary).click()
    }

    async verifyBeneficiaryDetails(beneficiary) {
        const beneficiaryItem = this.page.locator(this.locators.beneficiaryItem)
            .filter({ hasText: beneficiary.name })
        await expect(beneficiaryItem).toBeVisible()

        // Verify beneficiary name
        await expect(beneficiaryItem).toContainText(beneficiary.name);

        // Verify masked account number
        const maskedAccount = `${beneficiary.account.slice(0, 4)}******`;
        await expect(beneficiaryItem).toContainText(maskedAccount);

        // Verify bank name
        await expect(beneficiaryItem).toContainText(beneficiary.bank);
    }

    async editBeneficary(beneficiaryName, newName, newBank) {
        const beneficiary = this.page
            .locator(this.locators.beneficiaryItem)
            .filter({ hasText: beneficiaryName });

        await beneficiary
            .locator(this.locators.editBeneficaryButton)
            .click();

        await this.page.locator(this.locators.editBeneficaryName).clear()
        await this.page.locator(this.locators.editBeneficaryName).fill(newName)

        await this.page.locator(this.locators.editBeneficaryBank).selectOption(newBank)
        await this.page.locator(this.locators.updateBeneficaryButton).click()
    }

    async deleteBeneficiary(beneficiaryName) {
        const beneficiary = this.page
            .locator(this.locators.beneficiaryItem)
            .filter({ hasText: beneficiaryName });

        await beneficiary.locator(this.locators.deleteBeneficary).click()
        await this.page.locator(this.locators.deleteButton).click()
    }
    async verifyBeneficiaryDeleted(name) {
        await expect(
            this.page.locator(this.locators.beneficiaryItem)
                .filter({ hasText: name })).not.toBeVisible();
    }
}