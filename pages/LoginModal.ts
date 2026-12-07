import { Locator, Page } from '@playwright/test';
import { acceptDialog } from '../utils/dialogs';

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
        this.usernameInput = page.locator('#loginusername');
        this.passwordInput = page.locator('#loginpassword');
        this.submitButton = page.getByRole('button', { name: 'Log in' });

        this.modalTitle = page.getByRole('heading', { name: 'Log in' });
        this.usernameLabel = page.locator('#logInModal').getByText('Username:');
        this.passwordLabel = page.locator('#logInModal').getByText('Password:');
    }

    async fillLoginData(username: string, password: string) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
    }

    async getLoginDialogMessage(): Promise<string> {
        return acceptDialog(this.page, () => this.submitButton.click());
    }
}
