import { expect, test } from '../../fixtures/authFixture.js';
import { LoanCenterPage } from '../../pages/LoanCenterPage.js';
import { loanApplications } from '../../testdata/loanApplications.js';
import { getExpectedLoanStatus } from '../../utils/getExpectedLoanStatus';

test.describe('Loan Application Flow', () => {
    for (const applicant of loanApplications) {

        test(`should create loan application for income ${applicant.annualIncome} and loan amount ${applicant.requestedAmount}`,
            async ({ authenticatedPage }) => {
                const loanCenterPage = new LoanCenterPage(authenticatedPage);

                await loanCenterPage.loanCenterNavigation();

                await loanCenterPage.enterApplicationDetails(applicant)

                await loanCenterPage.submitApplication()

                await loanCenterPage.verifySuccessMessage()

                const refrenceID = await loanCenterPage.getLoanReferenceId()

                const displaysRefrenceID = await loanCenterPage
                    .getLoanApplicationRefrenceID(refrenceID)

                await expect(displaysRefrenceID).toHaveText(refrenceID)

                const loanApplicationDetails = await loanCenterPage.getLoanApplicationDetails(refrenceID)

                expect(loanApplicationDetails).toContain(applicant.loanType)

                expect(loanApplicationDetails).toContain(`Amount: $${applicant.requestedAmount}`)

                const expectedStatus = getExpectedLoanStatus(applicant.annualIncome, applicant.requestedAmount)
                const actualStatus = await loanCenterPage.getLoanApplicationStatus(refrenceID)

                expect(actualStatus).toBe(expectedStatus)
// Jeenkins test


            }
        )    
    }

})