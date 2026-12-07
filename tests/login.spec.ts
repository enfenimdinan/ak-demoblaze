import { test } from '../fixtures';
import { expect } from '@playwright/test';

test.use({ storageState: { cookies: [], origins: [] } });
test.beforeEach(async ({ homePage, navBar }) => {
    await homePage.goto();
    await navBar.loginLink.click();
});

// depends on project - sometimes we don't need a describe wrap
// so here I'm not using test suit on purpose - playwright group test by file anyway
test('user can log in with valid credentials', async ({ navBar, loginModal, testUser }) => {
    await expect(loginModal.modalTitle).toBeVisible();
    await expect(loginModal.usernameLabel).toBeVisible();
    await expect(loginModal.passwordLabel).toBeVisible();

    await loginModal.fillLoginData(testUser.username, testUser.password);
    await loginModal.submitButton.click();
    await expect(navBar.welcomeUserLink).toHaveText(`Welcome ${testUser.username}`);
    await expect(navBar.logoutLink).toBeVisible();
    await expect(navBar.loginLink).toBeHidden();
});

test('cant login with invalid password', async ({ loginModal, testUser }) => {
    await loginModal.fillLoginData(testUser.username, `${testUser.password}1`);
    expect(await loginModal.getLoginDialogMessage()).toBe('Wrong password.');
});

test('cant login with invalid username', async ({ loginModal, testUser }) => {
    await loginModal.fillLoginData(`${testUser.username}1`, testUser.password);
    expect(await loginModal.getLoginDialogMessage()).toBe('User does not exist.');
});
