import { createArticle } from '../../api/articles';
import { test, expect } from '../../fixtures/auth';
import { newArticle } from '../../utils/article';
import { faker } from '@faker-js/faker';
import { errorSchema } from '../../schemas/user';
import { articleSchema } from '../../schemas/article';

test('API-05 | Create article', async ({ authRequest, user }) => {
  const article = newArticle();

  const response = await authRequest.post('articles', { data: { article } });

  expect(response.status()).toBe(201);
  const body = articleSchema.parse(await response.json());

  expect(body.article.author.username).toBe(user.username);
  expect(body.article.title).toBe(article.title);
  expect(body.article.description).toBe(article.description);
  expect(body.article.body).toBe(article.body);
  expect(body.article.tagList).toEqual(article.tagList);
});

test('API-06 | Update own article', async ({ authRequest, user }) => {
  const article = await createArticle(authRequest);

  expect(article.author.username).toBe(user.username);
  const newTitle = faker.lorem.sentence();

  const response = await authRequest.put(`articles/${article.slug}`, {
    data: { article: { title: newTitle } },
  });

  expect(response.status()).toBe(200);
  const body = articleSchema.parse(await response.json());

  expect(body.article.author.username).toBe(user.username);
  expect(body.article.title).toBe(newTitle);
  expect(body.article.description).toBe(article.description);
  expect(body.article.body).toBe(article.body);
  expect(body.article.tagList).toEqual(article.tagList);
});

test('API-07 | Delete own article', async ({ authRequest }) => {
  const article = await createArticle(authRequest);

  const deleteResponse = await authRequest.delete(`articles/${article.slug}`);
  expect(deleteResponse.status()).toBe(204);

  const getResponse = await authRequest.get(`articles/${article.slug}`);
  expect(getResponse.status()).toBe(404);
});

test('API-09 | Create article without token', async ({ request }) => {
  const article = newArticle();

  const response = await request.post('articles', { data: { article } });

  expect(response.status()).toBe(401);
  errorSchema.parse(await response.json());
});

test('API-10 | Create article with empty title', async ({ authRequest }) => {
  const article = newArticle();

  const response = await authRequest.post('articles', {
    data: { article: { ...article, title: '' } },
  });
  expect(response.status()).toBe(422);
  errorSchema.parse(await response.json());
});

test("API-11 | Update another user's article", async ({ request, authRequest }) => {
  const listResponse = await request.get('articles');
  expect(listResponse.status()).toBe(200);
  const { articles } = await listResponse.json();
  const foreignArticle = articles[0];

  const response = await authRequest.put(`articles/${foreignArticle.slug}`, {
    data: { article: { title: 'Hacked title' } },
  });

  expect(response.status()).toBe(403);
});

test('API-12 | Get non-existent article', async ({ request }) => {
  const slug = `non-existent-${faker.string.alphanumeric(8).toLowerCase()}`;
  const response = await request.get(`articles/${slug}`);
  expect(response.status()).toBe(404);
  errorSchema.parse(await response.json());
});
