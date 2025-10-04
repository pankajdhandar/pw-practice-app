import { expect, test } from '@playwright/test'
test.beforeEach('first test', async ({ page }) => {
    await page.goto("http://localhost:4200/");
    await page.getByText("Forms").click();
    await page.getByText("Form Layouts").click();

})
test("Locator syntax rule  ", async ({ page }) => {
    await page.getByRole("textbox", { name: "Email" }).first().click();
    // await page.getByRole('button', { name: "SUBMIT" }).click();
    await page.getByLabel("Email").first().click();
    await page.getByTitle("IoT Dashboard").click();

})
/*
test('locating child element ', async ({ page }) => {

await page.locator('nb-card nb-radio :text-is("Option 1")).click();
await page.locator('nb-card').locator('nb-radio').locator(':text-is("Option 1")').click();

})
*/
test('Locating parent Element', async ({ page }) => {

    await page.locator('nb-card', { hasText: 'Using the Grid' }).getByRole('textbox', { name: "Email" }).click();
    await page.locator('nb-card').filter({ hasText: "Basic form" }).get
});
test('Reusing the loators', async ({ page }) => {
    const basicForm = page.locator('nb-card').filter({ hasText: "Basic form" })
    const emailField = basicForm.getByRole('textbox', { name: 'Email' });
    const passwordfield = basicForm.getByRole('textbox', { name: "Password" });
    const submitBtn = basicForm.getByRole('button', { name: "Submit" })

    await emailField.fill("test@test.com");
    await passwordfield.fill("test@123");
    await page.locator('nb-checkbox').getByText('Check me out').check();
    await submitBtn.click();
})
test('Extracting textfrom ', async ({ page }) => {
    const basicForm = page.locator('nb-card').filter({ hasText: "Basic form" })
    const buttonText = await basicForm.locator('button').textContent();
    expect(buttonText).toEqual('Submit');

    //all text values
    const allRadioButtonsLabels = await page.locator('nb-radio').allTextContents();
    expect(allRadioButtonsLabels).toContain('Option 1');

    /// vaidate input value
    const emailField = await basicForm.getByRole('textbox', { name: 'Email' });
    await emailField.fill('test@test.com');
    const emailvalue = await emailField.inputValue();
    expect(emailvalue).toEqual('test@test.com');
})
test('assertions', async ({ page }) => {
    const basicFormBtn = page.locator('nb-card').filter({ hasText: "Basic form" }).locator('button');
    const text = await basicFormBtn.textContent();
    expect(text).toEqual('Submit');
    //locator assetions
    await expect(basicFormBtn).toHaveText('Submit')

    // soft assertions
    await expect.soft(basicFormBtn).toHaveText('Submit4');
    await basicFormBtn.click();

})