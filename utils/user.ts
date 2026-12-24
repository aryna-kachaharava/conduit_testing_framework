import { faker } from '@faker-js/faker';
export function newUser() {
  const id = faker.string.alphanumeric(10).toLowerCase();
  return {
    email: `qa_${id}@qa.com`,
    password: faker.internet.password({ length: 12 }),
    username: `qa_${id}`,
  };
}
