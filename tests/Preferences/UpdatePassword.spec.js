import { expect, test } from '../../fixtures/authFixture.js';
import { PreferencesPage } from '../../pages/PreferencesPage.js';
import { PasswordTestData } from '../../testdata/preferencesData.js';

for(const data of PasswordTestData){
   test(`Update Password ${data.testcase}`, async({ authenticatedPage }) =>{
    const preferences = new PreferencesPage(authenticatedPage)

    await preferences.navigatetoPreferencesPage()

    await preferences.updatePassword(
        data.currentPassword,
        data.newPassword,
        data.confirmPassword
    )

    await expect (preferences.passwordUpdateMessage).toHaveText(data.expectedMessage)
   })
}