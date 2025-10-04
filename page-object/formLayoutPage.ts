import { Page } from '@playwright/test';

export class FormLayoutPage {
    private page: Page

    constructor(page: Page) {
        this.page = page
    }

    async submitUsingTheGridForm(email: string, password: string, optionText: string) {
        const usingTheGridInputField = this.page.locator('nb-card', { hasText: "Using the Grid" })
        await usingTheGridInputField.getByRole('textbox', { name: 'Email' }).fill(email);
        await usingTheGridInputField.getByRole('textbox', { name: 'Password' }).fill(password);
        //await usingTheGridInputField.getByRole('combobox').selectOption(optionText);
        // await usingTheGridInputField.getByRole('button', { name: 'Sign in' }).click();

        await usingTheGridInputField.getByRole('radio', { name: optionText }).check({ force: true });
        await usingTheGridInputField.getByRole('button', { name: 'Sign in' }).click();
    }

    async submitInlineForm(name: string, email: string, RememberMe: boolean) {
        const inlineForm = this.page.locator('nb-card', { hasText: 'Inline form' })
        await inlineForm.getByPlaceholder('Jane Doe').fill(name);
        await inlineForm.getByPlaceholder('Email').fill(email);
        if (RememberMe) {
            await inlineForm.getByRole('checkbox').check({ force: true });
        }
        await inlineForm.getByRole('button', { name: 'Submit' }).click();

    }
}
