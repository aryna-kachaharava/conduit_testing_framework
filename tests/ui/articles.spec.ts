import { test, expect } from '../../fixtures/auth';
import { EditorPage } from '../../pages/EditorPage';
import { ArticlePage } from '../../pages/ArticlePage';
import { newArticle } from '../../utils/article';
import { createArticle } from '../../api/articles';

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

  await expect(articlePage.title).toBeVisible();
});
