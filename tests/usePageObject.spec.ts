import { test, expect } from '@playwright/test';
import { PageManager } from '../page-object/pageManager';
import { NavigationPage } from '../page-object/navigationPage';
import { FormLayoutPage } from '../page-object/formLayoutPage';

import { faker } from '@faker-js/faker';


test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:4200/');
});
test('Navigate to form page', async ({ page }) => {
    const pm = new PageManager(page);
    // const navigateTo = new NavigationPage(page);
    await pm.navigateTo().formLayoutPage();
    await pm.navigateTo().datepickerPage();
    await pm.navigateTo().toasterPage();

})
test('parametrized method', async ({ page }) => {
    const pm = new PageManager(page);
    const randomFullName = faker.person.fullName();
    const randomEmail = `${randomFullName.replace(' ', '')}${faker.number.int(1000)}@test.com`

    //const navigateTo = new NavigationPage(page);
    const onformLayoutPage = new FormLayoutPage(page);
    await pm.navigateTo().formLayoutPage()
    await pm.onFormLayoutPage().submitUsingTheGridForm('test@1234.com', 'test1234', 'Option 2');
    await pm.navigateTo().datepickerPage();
    //await pm.onDatepickerPage().selectCommonDatePickerDateFromToday(10);
    //await pm.onDatepickerPage().selectCommonDatePickerWithrangeFromToday(20);
    await onformLayoutPage.submitInlineForm(randomFullName, randomEmail, true)



})