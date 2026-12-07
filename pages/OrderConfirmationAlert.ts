import { Locator, Page } from '@playwright/test';

export class OrderConfirmationAlert {
    readonly page: Page;
    readonly title: Locator;
    readonly details: Locator;
    readonly confirmButton: Locator;
    readonly dialog: Locator;

    constructor(page: Page) {
        this.page = page;
        this.title = page.getByRole('heading', { name: 'Thank you for your purchase!' });
        // once again - better to have proper locators T_T
        this.details = page.locator('p.lead');
        this.confirmButton = page.getByRole('button', { name: 'OK' });
        this.dialog = page.locator('.sweet-alert');
    }
}
