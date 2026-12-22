import { expect, test } from '../../fixtures/authFixture.js';
import { PreferencesPage } from '../../pages/PreferencesPage.js';
import { newPhonenumber } from '../../testdata/preferencesData.js';

test.describe('Validate Profile Update flow', () => {
    test('Validate the updated phonenumber', async ({ authenticatedPage }) => {
        const preferences = new PreferencesPage(authenticatedPage)

        // Naviagte to Prefrences Page
        await preferences.navigatetoPreferencesPage()

        // Save phonenumber in variable
        const phonenumber = newPhonenumber

        // update the phone number filed
        await preferences.updatePhoneNumber(phonenumber)

        // Validate the success message
        await expect(preferences.profileUpdateSuccessMessage).toBeVisible();
    })

})