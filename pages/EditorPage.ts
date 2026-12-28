import { Page, Locator } from '@playwright/test';
import { Header } from './components/Header';

export class EditorPage {
  readonly titleInput: Locator;
  readonly descriptionInput: Locator;
  readonly bodyInput: Locator;
  readonly tagInput: Locator;
  readonly publishButton: Locator;
  readonly header: Header;
  constructor(private readonly page: Page) {
    this.titleInput = page.getByRole('textbox', { name: 'Article Title' });
    this.descriptionInput = page.getByRole('textbox', { name: "What's this article about?" });
    this.bodyInput = page.getByRole('textbox', { name: 'Write your article (in' });
    this.tagInput = page.getByRole('textbox', { name: 'Enter tags' });
    this.publishButton = page.getByRole('button', { name: 'Publish Article' });
    this.header = new Header(page);
  }

  async open() {
    await this.page.goto('/editor');
  }
  async publish(title: string, description: string, body: string, tag: string) {
    await this.titleInput.fill(title);
    await this.descriptionInput.fill(description);
    await this.bodyInput.fill(body);
    await this.tagInput.fill(tag);
    await this.tagInput.press('Enter');
    await this.publishButton.click();
  }
}
