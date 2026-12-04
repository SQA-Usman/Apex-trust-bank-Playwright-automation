import { BasePage } from './1_BasePage';
import { LoanCenterLocators } from "../locators/LoanCenterLocators";
import { expect } from '@playwright/test';


export class LoanCenterPage extends BasePage {
    constructor(page) {
        super(page)

        this.locators = LoanCenterLocators
    }
    async loanCenterNavigation() {
        await this.page.locator(this.locators.loanCenterNavigation).click()
    }

    async selectLoanType(loanType) {
        await this.page.locator(this.locators.loanType).selectOption(loanType)
    }

    async enterLoanDetails(amount, interestRate, tenure) {
        await this.page.locator(this.locators.loanAmount).fill(String(amount))
        await this.page.locator(this.locators.interestRate).fill(String(interestRate))
        await this.page.locator(this.locators.loanTerms).fill(String(tenure))
    }

    async clickCalculateEMI() {
        await this.page.locator(this.locators.calculateEMI).click()
    }

    async getEMIResult() {
        return await this.page.locator(this.locators.monthlyEMI).innerText();
    }

    async getTotalInterset() {
        return await this.page.locator(this.locators.totalIntersetPayable).innerText();
    }

    async enterApplicationDetails(applicant) {
        await this.page.locator(this.locators.fullName).fill(applicant.name)
        await this.page.locator(this.locators.annualIncome).fill(String(applicant.annualIncome))
        await this.page.locator(this.locators.employmentStatus).selectOption({ label: applicant.employmentStatus })
        await this.page.locator(this.locators.applyLoanType).nth(2).selectOption({ label: applicant.loanType });
        await this.page.locator(this.locators.requestedAmount).fill(String(applicant.requestedAmount))
    }

    async submitApplication() {
        await this.page.locator(this.locators.submitApplication).click()
    }

    async verifySuccessMessage() {
        await expect(
            this.page.locator(this.locators.loanApplicationSuccessMessage)
        ).toBeVisible();
    }

    async getLoanReferenceId() {
        const toastMessage = await this.page
            .locator(this.locators.loanApplicationSuccessMessage)
            .innerText();

        const match = toastMessage.match(/Reference:\s*(LN-\d+)/);

        return match[1];
    }

    async getLoanApplicationRefrenceID(refrenceID) {
        return this.page.locator(this.locators.loanReferenceIds).filter({ hasText: refrenceID })
    }

    async getLoanApplicationDetails(refrenceID) {
        return  this.page.locator(this.locators.loanReferenceIds)
            .filter({ hasText: refrenceID }).locator('..').locator(this.locators.loanApplicationDetails)
            .innerText()
    }

    async getLoanApplicationStatus(refrenceID){
        return  this.page.locator(this.locators.loanReferenceIds)
        .filter({hasText: refrenceID}).locator('../..').locator(this.locators.loanApplicationStatus)
        .innerText()
    }

}