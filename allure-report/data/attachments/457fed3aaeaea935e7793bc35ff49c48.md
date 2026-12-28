# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui\articles.spec.ts >> UI-10 | Article with special characters title opens
- Location: tests\ui\articles.spec.ts:72:1

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: getByRole('heading', { level: 1 })
Expected: "$$$$$$$$$$"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toHaveText" getByRole('heading', { level: 1 }) with timeout 5000ms
  - waiting for getByRole('heading', { level: 1 })

```

```yaml
- navigation:
    - link "Conduit":
        - /url: /
        - img "Conduit"
    - list:
        - listitem:
            - link "Home":
                - /url: /
        - listitem:
            - link " New Article":
                - /url: /editor
        - listitem:
            - link " Settings":
                - /url: /settings
        - listitem:
            - link "qa_dbixynjs0j":
                - /url: /profile/qa_dbixynjs0j
                - img
                - text: qa_dbixynjs0j
- contentinfo:
    - link "Conduit":
        - /url: /
        - img "Conduit"
    - text: © 2026. An interactive learning project from
    - link "RealWorld OSS Project":
        - /url: https://github.com/gothinkster/realworld
    - text: . Code licensed under MIT.
```

# Test source

```ts
  1  | import { test, expect } from '../../fixtures/auth';
  2  | import { EditorPage } from '../../pages/EditorPage';
  3  | import { ArticlePage } from '../../pages/ArticlePage';
  4  | import { newArticle } from '../../utils/article';
  5  | import { createArticle } from '../../api/articles';
  6  | import { faker } from '@faker-js/faker';
  7  |
  8  | test('UI-04 | Create article', async ({ authPage }) => {
  9  |   const article = newArticle();
  10 |   const editorPage = new EditorPage(authPage);
  11 |   const articlePage = new ArticlePage(authPage);
  12 |
  13 |   await editorPage.open();
  14 |   await editorPage.publish(article.title, article.description, article.body, article.tagList[0]);
  15 |
  16 |   await expect(articlePage.title).toHaveText(article.title);
  17 |   await expect(authPage.getByText(article.body)).toBeVisible();
  18 | });
  19 |
  20 | test('UI-05 | Edit own article', async ({ authPage, authRequest }) => {
  21 |   const article = await createArticle(authRequest);
  22 |   const newTitle = `Updated ${article.title}`;
  23 |   const articlePage = new ArticlePage(authPage);
  24 |   const editorPage = new EditorPage(authPage);
  25 |
  26 |   await articlePage.open(article.slug);
  27 |   await articlePage.editButton.click();
  28 |
  29 |   await expect(editorPage.titleInput).toHaveValue(article.title);
  30 |
  31 |   await editorPage.titleInput.fill(newTitle);
  32 |   await editorPage.publishButton.click();
  33 |
  34 |   await expect(articlePage.title).toHaveText(newTitle);
  35 | });
  36 |
  37 | test('UI-06 | Delete own article', async ({ authPage, authRequest }) => {
  38 |   const article = await createArticle(authRequest);
  39 |   const articlePage = new ArticlePage(authPage);
  40 |
  41 |   await articlePage.open(article.slug);
  42 |   await articlePage.deleteButton.click();
  43 |   await expect(authPage).toHaveURL('/');
  44 |
  45 |   const response = await authRequest.get(`articles/${article.slug}`);
  46 |   expect(response.status()).toBe(404);
  47 | });
  48 |
  49 | test('UI-07 | Add and delete comment', async ({ authPage, authRequest }) => {
  50 |   const article = await createArticle(authRequest);
  51 |   const articlePage = new ArticlePage(authPage);
  52 |
  53 |   await articlePage.open(article.slug);
  54 |   const comment = faker.lorem.sentence();
  55 |   await articlePage.commentInput.fill(comment);
  56 |   await articlePage.postCommentButton.click();
  57 |   await expect(articlePage.comments).toContainText(comment);
  58 |
  59 |   await articlePage.deleteCommentButton.click();
  60 |   await expect(articlePage.comments).toHaveCount(0);
  61 | });
  62 |
  63 | test('UI-09 | Non-existent article shows "not found"', async ({ page }) => {
  64 |   test.fail(true, 'BUG-01, docs/bug_reports.md');
  65 |   const articlePage = new ArticlePage(page);
  66 |
  67 |   await articlePage.open('non-existent-slug-12345');
  68 |
  69 |   await expect(page.getByText('Article not found')).toBeVisible();
  70 | });
  71 |
  72 | test('UI-10 | Article with special characters title opens', async ({ authPage, authRequest }) => {
  73 |   test.fail(true, 'BUG-02, docs/bug_reports.md');
  74 |   const title = '$$$$$$$$$$';
  75 |
  76 |   const response = await authRequest.post('articles', {
  77 |     data: { article: { ...newArticle(), title } },
  78 |   });
  79 |   expect(response.status()).toBe(201);
  80 |   const { article } = await response.json();
  81 |   console.log(article.slug);
  82 |
  83 |   const articlePage = new ArticlePage(authPage);
  84 |   await articlePage.open(article.slug);
  85 |
> 86 |   await expect(articlePage.title).toHaveText(title);
     |                                   ^ Error: expect(locator).toHaveText(expected) failed
  87 | });
  88 |
```
