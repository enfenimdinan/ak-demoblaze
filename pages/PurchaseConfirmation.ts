import { Locator, Page } from '@playwright/test';

export class PurchaseConfirmation {
    readonly page: Page;
    readonly root: Locator;
    readonly title: Locator;
    readonly details: Locator;
    readonly okButton: Locator;

    constructor(page: Page) {
        this.page = page;
        // sweetalert popup; "visible" class is added once the show animation has finished
        this.root = page.locator('.sweet-alert.visible');
        this.title = this.root.getByRole('heading', { name: 'Thank you for your purchase!' });
        this.details = this.root.locator('p.lead');
        this.okButton = this.root.getByRole('button', { name: 'OK' });
    }

    /** clicking OK mid-animation closes the popup without the redirect, so root waits for .visible */
    async confirm() {
        await this.okButton.click();
    }
}
