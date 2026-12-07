import { Locator, Page } from '@playwright/test';

export class NavBar {
    readonly page: Page;
    readonly loginLink: Locator;
    readonly logoutLink: Locator;
    readonly welcomeUserLink: Locator;
    readonly cartLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.loginLink = page.getByRole('link', { name: 'Log in' });
        this.logoutLink = page.getByRole('link', { name: 'Log out' });
        // not a big fun of this selector, but will do for demo
        this.welcomeUserLink = page.locator('#nameofuser');
        this.cartLink = page.getByRole('link', { name: 'Cart', exact: true });
    }
}
