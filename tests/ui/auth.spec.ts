import { test, expect } from '../../fixtures/auth';
import { LoginPage } from '../../pages/LoginPage';
import { RegisterPage } from '../../pages/RegisterPage';
import { newUser } from '../../utils/user';

test('UI-01 | User registration', async ({ page }) => {
  const newcomer = newUser();
  const registerPage = new RegisterPage(page);

  await registerPage.open();
  await registerPage.register(newcomer.username, newcomer.email, newcomer.password);

  await expect(page).toHaveURL('/');
  await expect(registerPage.header.userLink(newcomer.username)).toBeVisible();
});

test('UI-02	| User login and session persistence', async ({ page, user }) => {
  const loginPage = new LoginPage(page);

  await loginPage.open();
  await loginPage.login(user.email, user.password);
  await expect(page.getByRole('link', { name: user.username })).toBeVisible();

  await page.reload();
  await expect(page.getByRole('link', { name: user.username })).toBeVisible();
});

test('UI-03	| UI-03	User logout', async ({ page, user }) => {
  const loginPage = new LoginPage(page);

  await loginPage.open();
  await loginPage.login(user.email, user.password);
  await expect(loginPage.header.userLink(user.username)).toBeVisible();

  await loginPage.header.settingsLink.click();
  await page.getByRole('button', { name: 'logout' }).click();

  await expect(loginPage.header.signInLink).toBeVisible();
  await expect(loginPage.header.userLink(user.username)).toBeHidden();
});
