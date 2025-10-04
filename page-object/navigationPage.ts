import { Locator, Page } from "@playwright/test";

export class NavigationPage {
    readonly page: Page
    readonly formLayoutMenuItem: Locator
    readonly datePickerMenuItem: Locator
    readonly toasterMenuItem: Locator
    readonly smartTableMenuItem: Locator
    readonly toolTipMenuItem: Locator

    constructor(page: Page) {
        this.page = page
        this.formLayoutMenuItem = page.getByText('Form Layouts');
        this.datePickerMenuItem = page.getByText('Datepicker');
        this.toasterMenuItem = page.getByText('Toastr');
        this.smartTableMenuItem = page.getByText('Smart Table');
        this.toolTipMenuItem = page.getByText('Tooltip');

    }
    async formLayoutPage() {
        // await this.page.getByText('Forms').click();
        await this.selectGroupMenuItem("Forms");
        // await this.page.getByText('Form Layouts').click();
        await this.formLayoutMenuItem.click();
    }
    async datepickerPage() {
        //  await this.page.getByText("Forms").click();
        await this.selectGroupMenuItem("Forms");
        //  await this.page.waitForTimeout(1000);
        //await this.page.getByText('Datepicker').click();
        await this.datePickerMenuItem.click();
    }
    async toasterPage() {
        await this.selectGroupMenuItem("Modal & Overlays");
        //await this.page.getByText("Modal & Overlays").click();
        //  await this.page.getByText("Toastr").click();
        await this.toasterMenuItem.click();


    }
    async smartTablePage() {
        await this.selectGroupMenuItem("Tables & Data");
        //await this.page.getByText("Smart Table").click();
        await this.smartTableMenuItem.click();
    }
    async tooltipPage() {
        await this.selectGroupMenuItem("Modal & Overlays");
        await this.page.getByText("Tooltip").click();
        await this.toolTipMenuItem.click();
    }

    private async selectGroupMenuItem(groupItemTitle: String) {
        const groupMenuItem = await this.page.getByTitle(groupItemTitle);
        const expandedState = await groupMenuItem.getAttribute('aria-expanded');
        if (expandedState == 'false') {
            await groupMenuItem.click();
        }
    }











}