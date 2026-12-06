import { Locator, Page } from '@playwright/test';
import { acceptDialog } from '../utils/dialogs';
import { OrderDetails } from '../test-data/orders';

export class PlaceOrderModal {
    readonly page: Page;
    readonly root: Locator;
    readonly title: Locator;
    readonly total: Locator;
    readonly nameInput: Locator;
    readonly countryInput: Locator;
    readonly cityInput: Locator;
    readonly cardInput: Locator;
    readonly monthInput: Locator;
    readonly yearInput: Locator;
    readonly purchaseButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.root = page.locator('#orderModal');
        this.title = this.root.getByRole('heading', { name: 'Place order' });
        this.total = this.root.locator('#totalm');
        this.nameInput = this.root.locator('#name');
        this.countryInput = this.root.locator('#country');
        this.cityInput = this.root.locator('#city');
        this.cardInput = this.root.locator('#card');
        this.monthInput = this.root.locator('#month');
        this.yearInput = this.root.locator('#year');
        this.purchaseButton = this.root.getByRole('button', { name: 'Purchase' });
    }

    async fill(order: Partial<OrderDetails>) {
        if (order.name !== undefined) await this.nameInput.fill(order.name);
        if (order.country !== undefined) await this.countryInput.fill(order.country);
        if (order.city !== undefined) await this.cityInput.fill(order.city);
        if (order.card !== undefined) await this.cardInput.fill(order.card);
        if (order.month !== undefined) await this.monthInput.fill(order.month);
        if (order.year !== undefined) await this.yearInput.fill(order.year);
    }

    async purchase() {
        await this.purchaseButton.click();
    }

    /** clicks "Purchase" expecting the native validation alert; returns its message */
    async purchaseExpectingAlert(): Promise<string> {
        return acceptDialog(this.page, () => this.purchaseButton.click());
    }
}
