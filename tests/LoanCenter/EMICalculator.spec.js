import { expect, test } from '../../fixtures/authFixture.js';
import { LoanCenterPage } from '../../pages/LoanCenterPage.js';
import { calculateEMI } from '../../testdata/calculateEMI.js';
import { calculateExpectedEMI, calculateTotalInterest } from '../../utils/EMICalculator.spec.js';

test.describe('Validate Loan Center Page', () => {

    for (const data of calculateEMI) {

        test(`Verify EMI for ${data.loanType} loan: Amount ${data.amount}, Rate ${data.interestRate}%, Tenure ${data.tenure} months`,
            async ({ authenticatedPage }) => {

                const loanCenterPage = new LoanCenterPage(authenticatedPage);

                await loanCenterPage.loanCenterNavigation();

                await loanCenterPage.selectLoanType(data.loanType);

                await loanCenterPage.enterLoanDetails(
                    data.amount,
                    data.interestRate,
                    data.tenure
                );

                const expectedEMI = calculateExpectedEMI(
                    data.amount,
                    data.interestRate,
                    data.tenure
                );

                const expectedTotalInterset = calculateTotalInterest(
                    data.amount,
                    data.interestRate,
                    data.tenure
                );

                await loanCenterPage.clickCalculateEMI();

                //  Validate EMI
                const actualEMIText =
                    await loanCenterPage.getEMIResult();

                const actualEMI = Number(actualEMIText.replace(/[^0-9.-]/g, ''));

                expect(
                    actualEMI,
                    `Expected EMI: ${expectedEMI}, Actual EMI: ${actualEMI}`
                ).toBe(expectedEMI);

                // Validate Total Interset
                const actualIntersetRateText = await loanCenterPage.getTotalInterset();

                const actualIntersetRate = Number(actualIntersetRateText.replace(/[^0-9. -]/g, ''))

                expect(
                    actualIntersetRate, `Expected Total interset: ${expectedTotalInterset}, 
                Actual Total Interset: ${actualIntersetRate}`).toBe(expectedTotalInterset)

            }
        )
    }

})
