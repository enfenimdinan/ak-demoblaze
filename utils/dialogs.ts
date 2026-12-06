import { Page } from '@playwright/test';

export async function acceptDialog(page: Page, action: () => Promise<void>): Promise<string> {
    const message = new Promise<string>((resolve) => {
        page.once('dialog', async (dialog) => {
            resolve(dialog.message());
            await dialog.accept();
        });
    });
    await action();
    return message;
}
