import { APIRequestContext, expect } from '@playwright/test';
import { newUser } from '../utils/user';

export async function registerUser(request: APIRequestContext) {
  const user = newUser();
  const response = await request.post('users', { data: { user } });
  expect(response.status()).toBe(201);
  const body = await response.json();
  return { ...user, token: body.user.token };
}
