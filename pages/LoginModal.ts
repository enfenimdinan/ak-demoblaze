import { Locator, Page } from "@playwright/test";

export class LoginModal {
    readonly page: Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly submitButton: Locator;

    // discussable - is there need to check fields naming that we represent to users or not
    readonly modalTitle: Locator;
    readonly usernameLabel: Locator;
    readonly passwordLabel: Locator;


    constructor(page: Page) {
        this.page = page;
        this.usernameInput = this.page.locator('#loginusername');
        this.passwordInput = this.page.locator('#loginpassword');
        this.submitButton = this.page.getByRole('button', { name: 'Log in' });

        this.modalTitle = page.getByRole('heading', { name: 'Log in' });
        this.usernameLabel = page.locator('#logInModal').getByText('Username:');
        this.passwordLabel = page.locator('#logInModal').getByText('Password:');
    }

    async login(username: string, password: string) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.submitButton.click();
    }
}