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

    // returns cart items from the /viewcart response triggered by openCart
    // so tests can check the backend state, not only the rendered rows
    async getItems(openCart: () => Promise<void>): Promise<unknown[]> {
        const viewCart = this.page.waitForResponse((r) => r.url().endsWith('/viewcart'));
        await openCart();
        const { Items } = await (await viewCart).json();
        return Items;
    }

    productRow(productName: string): Locator {
        return this.rows.filter({ has: this.page.getByRole('cell', { name: productName, exact: true }) });
    }
}
