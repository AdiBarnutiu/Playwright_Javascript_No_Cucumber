import {test, expect } from "playwright/test";

/*Test Case 4: Logout User
1. Launch browser
2. Navigate to url 'http://automationexercise.com'
3. Verify that home page is visible successfully
4. Click on 'Signup / Login' button
5. Verify 'Login to your account' is visible
6. Enter correct email address and password
7. Click 'login' button
8. Verify that 'Logged in as username' is visible
9. Click 'Logout' button
10. Verify that user is navigated to login page*/

test('logout user', async ({page}) => {
    await page.goto("http://automationexercise.com")

    const consentButton = page.getByRole('button', {name: 'Consent'})
    await consentButton.click()
    await expect (page).toHaveTitle("Automation Exercise")

    const signUpButton = page.getByText(" Signup / Login")
    await signUpButton.click()

    const loginText = page.getByText("Login to your account")
    await expect (loginText).toBeVisible()

    const emailLogin = page.locator('[data-qa = "login-email"]')
    await emailLogin.fill("test@testing.ro")

    const passLogin = page.locator('[data-qa = "login-password"]')
    await passLogin.fill("abc123")

    const loginButton = page.getByRole('button', {name: "Login"})
    await loginButton.click()

    const loginInfo = page.getByText("Logged in as testuser1")
    await expect (loginInfo).toBeVisible()

    const logoutInfo = page.getByText("Logout")
    await logoutInfo.click()

    await expect (page).toHaveTitle("Automation Exercise - Signup / Login")

})

