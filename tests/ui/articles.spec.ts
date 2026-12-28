import { test, expect } from '../../fixtures/auth';
import { EditorPage } from '../../pages/EditorPage';
import { ArticlePage } from '../../pages/ArticlePage';
import { newArticle } from '../../utils/article';
import { createArticle } from '../../api/articles';
import { faker } from '@faker-js/faker';

test('UI-04 | Create article', async ({ authPage }) => {
  const article = newArticle();
  const editorPage = new EditorPage(authPage);
  const articlePage = new ArticlePage(authPage);

  await editorPage.open();
  await editorPage.publish(article.title, article.description, article.body, article.tagList[0]);

  await expect(articlePage.title).toHaveText(article.title);
  await expect(authPage.getByText(article.body)).toBeVisible();
});

test('UI-05 | Edit own article', async ({ authPage, authRequest }) => {
  const article = await createArticle(authRequest);
  const newTitle = `Updated ${article.title}`;
  const articlePage = new ArticlePage(authPage);
  const editorPage = new EditorPage(authPage);

  await articlePage.open(article.slug);
  await articlePage.editButton.click();

  await expect(editorPage.titleInput).toHaveValue(article.title);

  await editorPage.titleInput.fill(newTitle);
  await editorPage.publishButton.click();

  await expect(articlePage.title).toHaveText(newTitle);
});

test('UI-06 | Delete own article', async ({ authPage, authRequest }) => {
  const article = await createArticle(authRequest);
  const articlePage = new ArticlePage(authPage);

  await articlePage.open(article.slug);
  await articlePage.deleteButton.click();
  await expect(authPage).toHaveURL('/');

  const response = await authRequest.get(`articles/${article.slug}`);
  expect(response.status()).toBe(404);
});

test('UI-07 | Add and delete comment', async ({ authPage, authRequest }) => {
  const article = await createArticle(authRequest);
  const articlePage = new ArticlePage(authPage);

  await articlePage.open(article.slug);
  const comment = faker.lorem.sentence();
  await articlePage.commentInput.fill(comment);
  await articlePage.postCommentButton.click();
  await expect(articlePage.comments).toContainText(comment);

  await articlePage.deleteCommentButton.click();
  await expect(articlePage.comments).toHaveCount(0);
});

test('UI-09 | Non-existent article shows "not found"', async ({ page }) => {
  test.fail(true, 'BUG-01, docs/bug_reports.md');
  const articlePage = new ArticlePage(page);

  await articlePage.open('non-existent-slug-12345');

  await expect(page.getByText('Article not found')).toBeVisible();
});

test('UI-10 | Article with special characters title opens', async ({ authPage, authRequest }) => {
  test.fail(true, 'BUG-02, docs/bug_reports.md');
  const title = '$$$$$$$$$$';

  const response = await authRequest.post('articles', {
    data: { article: { ...newArticle(), title } },
  });
  expect(response.status()).toBe(201);
  const { article } = await response.json();
  console.log(article.slug);

  const articlePage = new ArticlePage(authPage);
  await articlePage.open(article.slug);

  await expect(articlePage.title).toHaveText(title);
});
