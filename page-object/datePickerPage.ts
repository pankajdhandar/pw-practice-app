import { Page } from '@playwright/test';
export class DatepickerPage {
    readonly page: Page
    constructor(page: Page) {
        this.page = page
    }
    async selecCommonDatePicker(numberOfDaysFromToday: number) {
        const calendarInputfield = this.page.getByPlaceholder('Form Picker');
        await calendarInputfield.click();
        let date = new Date();

        date.setDate(date.getDate() + numberOfDaysFromToday);
        const expectedDate = date.getDate().toString();
        const expectedMonthShot = date.toLocaleDateString
        const day = date.getDate();
        const month = date.toLocaleString('En-US', { month: 'short' });
        const expectedMonthLong = date.toLocaleDateString('en-US', { month: 'long' });
        const expectdYear = date.getFullYear();
        const dateToAssert = `${expectedMonthLong} ${expectedDate}, ${expectdYear}`;
        let caledarMonthAndYear = this.page.locator('.react-datepicker__current-month');
        const expectedMonthAndYear = `${expectedMonthLong} ${expectdYear}`;
        const year = date.getFullYear();
        const dateToSelect = `${month} ${day}, ${year}`;
        await this.page.getByRole('option', { name: dateToSelect }).click();
        /*
        while (!await caledarMonthAndYear.includes(expectedMonthAndYear)) {
        } 
        */
    }

}