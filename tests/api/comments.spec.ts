import { test, expect } from '../../fixtures/auth';
import { createArticle } from '../../api/articles';
import { faker } from '@faker-js/faker';
import { commentSchema } from '../../schemas/comment';

test('API-08 | Add and delete comment', async ({ authRequest }) => {
  const article = await createArticle(authRequest);
  const commentText = faker.lorem.sentence();
  const response = await authRequest.post(`articles/${article.slug}/comments`, {
    data: { comment: { body: commentText } },
  });
  expect(response.status()).toBe(201);

  const { comment } = commentSchema.parse(await response.json());
  expect(comment.body).toBe(commentText);

  const deleteResponse = await authRequest.delete(
    `articles/${article.slug}/comments/${comment.id}`,
  );

  expect(deleteResponse.status()).toBe(204);

  const getResponse = await authRequest.get(`articles/${article.slug}/comments`);
  expect(getResponse.status()).toBe(200);

  const { comments } = await getResponse.json();
  expect(comments).toHaveLength(0);
});
