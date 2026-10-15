import { test, expect } from '../../fixtures/authFixture.js';
import { FundsTransferPage } from '../../pages/FundsTrasnferPage.js';
import { beneficiaries } from '../../testdata/users.js';

test.describe('Test Transactions between accounts', () => {
    let fundsTransferPage;

    test.beforeEach(async ({ authenticatedPage }) => {
        fundsTransferPage = new FundsTransferPage(authenticatedPage)
        await fundsTransferPage.navigateToFundsTransfer()

    })

    test('Valdiate Transfer between Checking to Saving', async ({ authenticatedPage }) => {
        const transferAmount = '1000';
        await fundsTransferPage.transferBetweenAccounts(
            'checking',
            'savings',
            transferAmount)

        await fundsTransferPage.verifyTransferSuccessMessage(`Transfer of $${transferAmount}.00 completed successfully.`)

    })

    test('Valdiate Transfer between Saving to Checking', async ({ authenticatedPage }) => {
        const transferAmount = '2000';
        await fundsTransferPage.transferBetweenAccounts(
            'savings',
            'checking',
            transferAmount)

        await fundsTransferPage.verifyTransferSuccessMessage(`Transfer of $${transferAmount}.00 completed successfully.`)

    })

    test('Valdiate Enternal Transfer', async({ authenticatedPage }) => {
        const transferAmount = '1500';
        const beneficiary = beneficiaries.bob;
        await fundsTransferPage.externalWireTransfer(
            'External Wire Transfer',
            beneficiary.value,
            transferAmount
        )
    await fundsTransferPage.verifyTransferSuccessMessage(`Wire transfer of $${transferAmount}.00 to ${beneficiary.name} complete.`)
    })

})