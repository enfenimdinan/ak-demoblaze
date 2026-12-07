import { Locator, Page } from '@playwright/test';

export class CartPage {
    readonly page: Page;
    readonly rows: Locator;
    readonly total: Locator;
    readonly placeOrderButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.rows = page.locator('#tbodyid tr');
        this.total = page.locator('#totalp');
        this.placeOrderButton = page.getByRole('button', { name: 'Place Order' });
    }

    productRow(productName: string): Locator {
        return this.rows.filter({ has: this.page.getByRole('cell', { name: productName, exact: true }) });
    }
}
