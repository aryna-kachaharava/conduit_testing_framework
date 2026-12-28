import { test, expect } from '../../fixtures/auth';
import { EditorPage } from '../../pages/EditorPage';
import { ArticlePage } from '../../pages/ArticlePage';
import { newArticle } from '../../utils/article';

test('MOCK-01 | Empty global feed', async ({ page }) => {
  await page.route('**/api/articles?*', (route) =>
    route.fulfill({ json: { articles: [], articlesCount: 0 } }),
  );
  await page.goto('/');
  await expect(page.getByText('No articles are here... yet.')).toBeVisible();
});

test('MOCK-02 | Tags endpoint returns 500', async ({ page }) => {
  await page.route('**/api/tags', (route) => route.fulfill({ status: 500 }));
  await page.goto('/');
  await expect(page.locator('.article-preview').first()).toBeVisible();
});

test('MOCK-03 |  Publish button is disabled during a slow request', async ({ authPage }) => {
  let postCount = 0;
  let release!: () => void;
  const gate = new Promise<void>((resolve) => (release = resolve));

  await authPage.route('**/api/articles', async (route) => {
    if (route.request().method() !== 'POST') return route.fallback();
    postCount++;
    await gate;
    await route.continue();
  });

  const article = newArticle();
  const editorPage = new EditorPage(authPage);
  const articlePage = new ArticlePage(authPage);

  await editorPage.open();
  await editorPage.titleInput.fill(article.title);
  await editorPage.descriptionInput.fill(article.description);
  await editorPage.bodyInput.fill(article.body);

  await editorPage.publishButton.click();
  await expect(editorPage.publishButton).toBeDisabled();

  release();
  await expect(articlePage.title).toHaveText(article.title);
  expect(postCount).toBe(1);
});
