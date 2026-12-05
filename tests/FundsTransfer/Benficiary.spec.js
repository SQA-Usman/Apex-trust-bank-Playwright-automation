import { test } from '../../fixtures/authFixture.js';
import { FundsTransferPage } from '../../pages/FundsTrasnferPage.js';
import { beneficaryData } from '../../testdata/users.js';
import { editBeneficaryData } from '../../testdata/users.js';
import { deleteBeneficaryData } from '../../testdata/users.js';

test.describe('Test Add, Edit, Delete Beneficiaries', () => {
    let fundsTransferPage;

    test.beforeEach(async ({ authenticatedPage }) => {
        fundsTransferPage = new FundsTransferPage(authenticatedPage);
        await fundsTransferPage.navigateToFundsTransfer();
    })

    test('Add new Beneficary', async ({ authenticatedPage }) => {
        // Add the Beneficary
        await fundsTransferPage.addBenificary(
            // Get Data from users.js file
            beneficaryData.name,
            beneficaryData.account,
            beneficaryData.bank
        )
        // Verify Beneficary is created
        await fundsTransferPage.verifyBeneficiaryDetails(beneficaryData);
    })

    test('Edit the Beneficary', async ({ authenticatedPage }) => {
        // Arrange - Create beneficiary
        await fundsTransferPage.addBenificary(
            beneficaryData.name,
            beneficaryData.account,
            beneficaryData.bank
        )
        await fundsTransferPage.verifyBeneficiaryDetails(beneficaryData);

        // Act - Edit beneficiary
        await fundsTransferPage.editBeneficary(
            beneficaryData.name,
            editBeneficaryData.name,
            editBeneficaryData.bank
        )

        // Assert - Verify updated beneficiary
        const updatedBeneficiary = {
            name: editBeneficaryData.name,
            account: beneficaryData.account,
            bank: editBeneficaryData.bank
        }
        await fundsTransferPage.verifyBeneficiaryDetails(updatedBeneficiary);
    })


    test('Validate delete Beneficary funtionality', async ({ authenticatedPage }) => {
        // Arrange - Create beneficiary
        await fundsTransferPage.addBenificary(
            deleteBeneficaryData.name,
            deleteBeneficaryData.account,
            deleteBeneficaryData.bank
        )
        await fundsTransferPage.verifyBeneficiaryDetails(deleteBeneficaryData);

        // Delete Beneficary
        await fundsTransferPage.deleteBeneficiary(deleteBeneficaryData.name)

        // Confirm its deleted
        await fundsTransferPage.verifyBeneficiaryDeleted(deleteBeneficaryData.name)
    })
})