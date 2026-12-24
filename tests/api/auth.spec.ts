import { test, expect } from '@playwright/test';
import { newUser } from '../../utils/user';
import { registerUser } from '../../api/users';
import { faker } from '@faker-js/faker';
import { userSchema, errorSchema } from '../../schemas/user';

test('API-01 | User registration', async ({ request }) => {
  const user = newUser();
  const response = await request.post('users', { data: { user } });

  expect(response.status()).toBe(201);
  const body = userSchema.parse(await response.json());

  expect(body.user.email).toBe(user.email);
  expect(body.user.username).toBe(user.username);
});

test('API-02 | User login', async ({ request }) => {
  const user = await registerUser(request);

  const response = await request.post('users/login', {
    data: { user: { email: user.email, password: user.password } },
  });
  expect(response.status()).toBe(200);
  const body = userSchema.parse(await response.json());

  expect(body.user.email).toBe(user.email);
  expect(body.user.username).toBe(user.username);
});

test('API-03 | Login with invalid password', async ({ request }) => {
  const user = await registerUser(request);
  const response = await request.post('users/login', {
    data: { user: { email: user.email, password: faker.internet.password({ length: 12 }) } },
  });
  expect(response.status()).toBe(401);
  errorSchema.parse(await response.json());
});

test('API-04 | Registration with empty required field', async ({ request }) => {
  const user = newUser();
  const response = await request.post('users', { data: { user: { ...user, email: '' } } });
  expect(response.status()).toBe(422);
  errorSchema.parse(await response.json());
});
