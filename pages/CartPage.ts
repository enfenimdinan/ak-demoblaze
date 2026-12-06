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

    /**
     * Opens the cart and waits for the backend cart response.
     * Rows are rendered asynchronously (one extra request per item), so callers should
     * assert rows with web-first assertions; the returned item count is the source of truth.
     */
    async goto(): Promise<number> {
        const cartResponse = this.page.waitForResponse((r) => r.url().endsWith('/viewcart') && r.ok());
        await this.page.goto('cart.html');
        const body = await (await cartResponse).json();
        return body.Items.length;
    }

    row(productName: string): Locator {
        return this.rows.filter({ has: this.page.getByRole('cell', { name: productName, exact: true }) });
    }

    async placeOrder() {
        await this.placeOrderButton.click();
    }
}
