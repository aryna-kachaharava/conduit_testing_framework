import { Page, Locator } from '@playwright/test';
export class Header {
  readonly root: Locator;

  readonly logo: Locator;
  readonly homeLink: Locator;

  readonly signInLink: Locator;
  readonly signUpLink: Locator;

  readonly newArticleLink: Locator;
  readonly settingsLink: Locator;

  constructor(page: Page) {
    this.root = page.getByRole('navigation');
    this.logo = this.root.getByRole('link', { name: 'conduit' });
    this.homeLink = this.root.getByRole('link', { name: 'Home' });
    this.signInLink = this.root.getByRole('link', { name: 'Sign in' });
    this.signUpLink = this.root.getByRole('link', { name: 'Sign up' });
    this.newArticleLink = this.root.getByRole('link', { name: 'New Article' });
    this.settingsLink = this.root.getByRole('link', { name: 'Settings' });
  }

  userLink(username: string) {
    return this.root.getByRole('link', { name: username });
  }
}
