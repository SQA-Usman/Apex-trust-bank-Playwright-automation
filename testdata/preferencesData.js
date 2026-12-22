export const newPhonenumber = '05' + Math.floor(10000000 + Math.random() * 90000000)

export const PasswordTestData = [
    {
        testcase: 'Valid Password Update',
        currentPassword: 'Password123!',
        newPassword: 'ABC@1234',
        confirmPassword: 'ABC@1234',
        expectedMessage: 'Password changed successfully'
    },
    {
        testcase: 'Incorrect Old Password',
        currentPassword: 'ABC@123',
        newPassword: 'ABC@123',
        confirmPassword: 'ABC@123',
        expectedMessage: 'Current password is incorrect'
    },
    {
        testcase: 'Password is less than 8',
        currentPassword: 'Password123!',
        newPassword: 'ABC@123',
        confirmPassword: 'ABC@123',
        expectedMessage: 'New password must be at least 8 characters'
    },
    {
        testcase: 'Password confirmation mismatch',
        currentPassword: 'Password123!',
        newPassword: 'ABC@1234',
        confirmPassword: 'ABC@123456',
        expectedMessage: 'Passwords do not match'
    }

]