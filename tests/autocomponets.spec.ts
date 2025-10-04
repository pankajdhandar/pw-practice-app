import { test, expect } from '@playwright/test';
test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:4200/');
});
test.describe('Form layout page', () => {
    test.beforeEach(async ({ page }) => {

        await page.getByText('Forms').click();
        await page.getByText('Form Layouts').click();

    });
    test('input fields', async ({ page }) => {
        const usingTheGridInputField = page.locator('nb-card', { hasText: 'Using The Grid' }).getByRole('textbox', { name: 'Email' });

        await usingTheGridInputField.fill('test@test.com');
        // await expect(usingTheGridInputField).toHaveValue('test@test.com');
        // await usingTheGridInputField.clear();
        //  await usingTheGridInputField.fill('teat2@teat.com', { delay: 500 });
        // generic assertions
        const emailinput = await usingTheGridInputField.inputValue();
        expect(emailinput).toEqual('test@test.com');

    })
    test('Radio buttons', async ({ page }) => {
        const usingTheGrid = page.locator('nb-card', { hasText: 'Using The Grid' });
        await usingTheGrid.getByLabel('Option 1').check({ force: true });
        const radiostatus = await usingTheGrid.getByLabel('Option 1').isChecked();
        expect(radiostatus).toBeTruthy();


        await usingTheGrid.getByRole('radio', { name: 'Option 2' }).check({ force: true });
        expect(await usingTheGrid.getByLabel('Option 1').isChecked()).toBeFalsy();
        expect(await usingTheGrid.getByRole('radio', { name: 'Option 2' }).isChecked()).toBeTruthy();
        // await radiostatus2.check({ force: true });
        // expect(radiostatus2).toBeTruthy();
        // expect(radiostatus).toBeFalsy();

        //  await expect(usingTheGrid.getByLabel('Option 1')).toBeChecked();
        //const firstRadioButton = page.locator('nb-radio', { hasText: 'Option 1' });
        //const secondRadioButton = page.locator('nb-radio', { hasText: 'Option 2' });
        //await firstRadioButton.check({ force: true });
        // await firstRadioButton.isChecked()
        //await expect(firstRadioButton).toBeChecked();

    })

})
test('checkboxes', async ({ page }) => {
    await page.getByText("Modal & Overlays").click();
    await page.getByText("Toastr").click();
    await page.getByRole('checkbox', { name: 'Hide on click' }).check({ force: true });
    await page.getByRole('checkbox', { name: 'Prevent arising of duplicate toast' }).check({ force: true });
    const allcheckboxes = await page.getByRole('checkbox');
    for (const box of await allcheckboxes.all()) {
        await box.check({ force: true });
        //   await box.uncheck({ force: true });
        //expect(await box.isChecked()).toBeFalsy();
        expect(await box.isChecked()).toBeTruthy();

    }

})
test('list of dropdowns', async ({ page }) => {
    const dropDownMenu = page.locator('ngx-header nb-select');
    await dropDownMenu.click();
    const optionList = page.locator('nb-option-list nb-option')
    await expect(optionList).toHaveCount(4);
    await expect(optionList.nth(0)).toHaveText('Light');
    await expect(optionList).toHaveText(['Light', 'Dark', 'Cosmic', 'Corporate']);
    await optionList.filter({ hasText: 'Dark' }).click();
    const header = page.locator('nb-layout-header');
    //await expect(header).toHaveCSS('background-color', 'rgb(50,50,89)');
    await expect(header).toHaveCSS('background-color', 'rgb(50,50,89)');
});
test('tooltip', async ({ page }) => {
    await page.getByText('Modal & Overlays').click();
    await page.getByText('Tooltip').click();
    const toolTipCard = page.locator('nb-card', { hasText: 'Tooltip Placements' });
    await toolTipCard.getByRole('button', { name: 'Top' }).hover();
    // await toopTipCard.getByRole('toltip')
    // const toolTip = page.locator('nb-tooltip').textContent();
    //await expect(toolTip).toEqual('This is a tooltip on top');

})
test('dialog box', async ({ page }) => {
    await page.getByText("Tables & Data").click();
    await page.getByText('Smart Table').click();
    page.on('dialog', dialog => {
        expect(dialog.message()).toEqual('Are you sure you want to delete?');
        dialog.accept();
    })
    await page.getByRole('table').locator('tr', { hasText: 'mdo@gmail.com' }).locator('.nb-trash').click();
    await expect(page.locator('table tr').first()).not.toHaveText('mdo@gmail.com');
})
test('web table', async ({ page }) => {
    await page.getByText("Tables & Data").click();
    await page.getByText('Smart Table').click();
    const targetRow = page.getByRole('row', { name: 'mdo@gmail.com' })
    await targetRow.locator('.nb-edit').click();
    await targetRow.getByPlaceholder('Age').clear();
    await targetRow.getByPlaceholder('Age').fill('35');
    await targetRow.locator('.nb-checkmark').click();
    await page.locator('.ng2-smart-pagination.pagination').getByText('2').click();
    const targetRowById = page.getByRole('row', { name: '11' }).filter({ has: page.locator('td').nth(1).getByText('11') })

    await targetRowById.locator('.nb-edit').click();
    await page.locator('input-editor').getByPlaceholder('E-mail').clear();

    await page.locator('input-editor').getByPlaceholder('E-mail').fill('testt12@test.com');
    await page.locator(".nb-checkmark").click();
    await expect(targetRowById.locator('td').nth(5)).toHaveText('testt12@test.com');
    //test filter data in table
    const ages = ['20', '30', '40', '200'];
    for (const age of ages) {
        await page.locator('input-filter').getByPlaceholder('Age').clear();
        await page.locator('input-filter').getByPlaceholder('Age').fill(age);
        await page.waitForTimeout(500);
        const ageRows = page.locator('tbody tr');
        for (const row of await ageRows.all()) {
            const cellValue = await row.locator('td').last().textContent();
            if (age == '200') {
                expect(await page.getByRole('table').textContent()).toContain('No data found');
            } else { expect(cellValue).toEqual(age); }


        }
    }
});
test('date picker', async ({ page }) => {
    await page.getByText("Forms").click();
    await page.getByText('Datepicker').click();
    const calendarInputField = page.getByPlaceholder('Form Picker')
    await calendarInputField.click();
    let date = new Date();
    date.setDate(date.getDate() + 1);
    const expectedDate = date.getDate().toString();
    const expectedMonthShot = date.toLocaleString('En-US', { month: 'short' });
    const expectedYear = date.getFullYear();
    const expectedMonthLong = date.toLocaleString('En-US', { month: 'long' });
    const dateToAsset = `${expectedMonthShot} ${expectedDate}, ${expectedYear}`;

    let calendarMonthYear = await page.locator('nb-calendar-view-mode').textContent();
    const expectedMonthYear = `${expectedMonthLong} ${expectedYear}`;
    await page.locator('[class="day-cell ng-star-inserted"]').getByText(expectedDate, { exact: true }).click();
    await expect(calendarInputField).toHaveValue(dateToAsset);
    // await dateToSelect.getByText('18').click();
})
test('slider', async ({ page }) => {
    const tempGauge = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger  circle')
    await tempGauge.evaluate(node => {
        node.setAttribute('cx', '251.69')
        node.setAttribute('cy', '208.44')
    })
    await tempGauge.click();
})
