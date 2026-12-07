import { Locator, Page } from '@playwright/test';
import { acceptDialog } from '../utils/dialogs';
import { OrderDetails } from '../test-data/orders';

export class PlaceOrderModal {
    readonly page: Page;
    readonly title: Locator;
    readonly total: Locator;
    readonly nameInput: Locator;
    readonly countryInput: Locator;
    readonly cityInput: Locator;
    readonly cardInput: Locator;
    readonly monthInput: Locator;
    readonly yearInput: Locator;
    readonly purchaseButton: Locator;

    readonly nameTitle: Locator;
    readonly countryTitle: Locator;
    readonly cityTitle: Locator;
    readonly cardTitle: Locator;
    readonly monthTitle: Locator;
    readonly yearTitle: Locator;

    constructor(page: Page) {
        this.page = page;
        this.title = page.getByRole('heading', { name: 'Place order' });
        this.total = page.locator('#totalm');
        this.nameInput = page.locator('#name');
        this.countryInput = page.locator('#country');
        this.cityInput = page.locator('#city');
        this.cardInput = page.locator('#card');
        this.monthInput = page.locator('#month');
        this.yearInput = page.locator('#year');
        this.purchaseButton = page.getByRole('button', { name: 'Purchase' });

        this.nameTitle = page.getByRole('textbox', { name: 'Name:' });
        this.countryTitle = page.getByRole('textbox', { name: 'Country:' });
        this.cityTitle = page.getByRole('textbox', { name: 'City:' });
        this.cardTitle = page.getByRole('textbox', { name: 'Credit card:' });
        this.monthTitle = page.getByRole('textbox', { name: 'Month:' });
        this.yearTitle = page.getByRole('textbox', { name: 'Year:' });
    }

    async fillOrderFields(order: Partial<OrderDetails>) {
        if (order.name !== undefined) await this.nameInput.fill(order.name);
        if (order.country !== undefined) await this.countryInput.fill(order.country);
        if (order.city !== undefined) await this.cityInput.fill(order.city);
        if (order.card !== undefined) await this.cardInput.fill(order.card);
        if (order.month !== undefined) await this.monthInput.fill(order.month);
        if (order.year !== undefined) await this.yearInput.fill(order.year);
    }

    async getPurchaseDialogMessage(): Promise<string> {
        return acceptDialog(this.page, () => this.purchaseButton.click());
    }
}
