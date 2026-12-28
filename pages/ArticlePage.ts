import { Page, Locator } from '@playwright/test';
import { Header } from './components/Header';

export class ArticlePage {
  readonly title: Locator;
  readonly header: Header;
  readonly editButton: Locator;
  readonly deleteButton: Locator;
  readonly commentInput: Locator;
  readonly postCommentButton: Locator;
  readonly comments: Locator;
  readonly deleteCommentButton: Locator;
  constructor(private readonly page: Page) {
    this.title = page.getByRole('heading', { level: 1 });
    this.header = new Header(page);
    this.editButton = page.getByRole('link', { name: 'Edit Article' }).first();
    this.deleteButton = page.getByRole('button', { name: 'Delete Article' }).first();
    this.commentInput = page.getByRole('textbox', { name: 'Write a comment...' });
    this.postCommentButton = page.getByRole('button', { name: 'Post Comment' });
    this.comments = page.locator('.card:not(.comment-form)');
    this.deleteCommentButton = this.comments.locator('.ion-trash-a');
  }

  async open(slug: string) {
    await this.page.goto(`/article/${slug}`);
  }
}
