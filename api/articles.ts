import { APIRequestContext, expect } from '@playwright/test';
import { newArticle } from '../utils/article';

export async function createArticle(request: APIRequestContext) {
  const response = await request.post('articles', { data: { article: newArticle() } });
  expect(response.status()).toBe(201);
  const body = await response.json();
  return body.article;
}
