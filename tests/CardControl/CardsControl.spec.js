import { expect, test } from '../../fixtures/authFixture.js';
import { CardControlPage } from '../../pages/CardsControlPage.js';

test.describe('Validate Card Control page', () => {
    let cardControlPage;

    test.beforeEach(async ({ authenticatedPage }) => {
        cardControlPage = new CardControlPage(authenticatedPage)
        await cardControlPage.cardPageNavigation();

    })

    test('Valdiate FreezeCard flow', async ({ authenticatedPage }) => {
        // Freeze the card
        await cardControlPage.freezeCard(true)
        await cardControlPage.verifyCardStatus('Status: Locked')

        // Unfreeze the card
        await cardControlPage.freezeCard(false);
        await cardControlPage.verifyCardStatus('Status: Active');
    })

    test('Validate Purchase Limit', async ({ authenticatedPage }) => {
        const limitAmount = '2500'

        await cardControlPage.setDailyPurchaseLimit(limitAmount)

        await cardControlPage.verifyDailyLimitPurchase(limitAmount)

        await cardControlPage.saveDailyPurchaseLimit()

        await cardControlPage.validateLimitSuccessMessage()

    })

    test('should enable and disable international usage', async ({ authenticatedPage }) => {
        const toggle = authenticatedPage.locator(
            cardControlPage.locators.internationalToggle)

        //   Turn On
        await cardControlPage.setInternationalUsage(true)
        await expect(toggle).toBeChecked()

        // Turn Off
        await cardControlPage.setInternationalUsage(false)
        await expect(toggle).not.toBeChecked()
    })

    test('should save daily purchase limit using Save Settings button', async ({ authenticatedPage }) => {
        const limitAmount = 600

        // set the limit
        await cardControlPage.setDailyPurchaseLimit(limitAmount)

        // click save settings button
        await cardControlPage.clickSaveSettings()

        // validate the success message
        await cardControlPage.validateLimitSuccessMessage()
    })

    test('should successfully request a replacement card', async ({ authenticatedPage }) => {
        const reasons = ['Lost', 'Stolen', 'Damaged'];
        for (const reason of reasons) {
            await cardControlPage.replaceCard(reason)

            // Validate the success message
            await cardControlPage.replaceCardSuccessMessage()
        }
    })
})