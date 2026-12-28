import { Page, Locator } from '@playwright/test';
import { Header } from './components/Header';

export class ArticlePage {
  readonly title: Locator;
  readonly header: Header;
  readonly editButton: Locator;
  constructor(private readonly page: Page) {
    this.title = page.getByRole('heading', { level: 1 });
    this.header = new Header(page);
    this.editButton = page.getByRole('link', { name: 'Edit Article' }).first();
  }
  async open(slug: string) {
    await this.page.goto(`/article/${slug}`);
  }
}
