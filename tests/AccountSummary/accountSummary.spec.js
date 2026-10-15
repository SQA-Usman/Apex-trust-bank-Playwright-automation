import { test, expect } from '../../fixtures/authFixture.js';
import { AccountSummaryPage } from "../../pages/AccountSummaryPage.js";

test('User can hide and show account balance', async({authenticatedPage}) => {
    const accountSummaryPage = new AccountSummaryPage(authenticatedPage)

    // Save the balances
    const orignalCheckingBalance = await accountSummaryPage.checkingAccount.textContent()
    const orignalSavingBalance  = await accountSummaryPage.savingAccount.textContent()
    const orignalTotalNetWorth = await accountSummaryPage.totalNetworth.textContent()
    
    // Validate the Balance is hidden
    await accountSummaryPage.toggleBalanceVisibility()
    await expect (accountSummaryPage.checkingAccount).toHaveText('$******')
    await expect (accountSummaryPage.savingAccount).toHaveText('$******')
    await expect (accountSummaryPage.totalNetworth).toHaveText('$******')

    // Validate the Balance is visible
    await accountSummaryPage.toggleBalanceVisibility()
    await expect(accountSummaryPage.checkingAccount).toHaveText(orignalCheckingBalance)
    await expect(accountSummaryPage.savingAccount).toHaveText(orignalSavingBalance)
    await expect(accountSummaryPage.totalNetworth).toHaveText(orignalTotalNetWorth)
})