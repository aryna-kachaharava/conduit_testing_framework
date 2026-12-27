import { faker } from '@faker-js/faker';

export function newArticle() {
  return {
    title: faker.lorem.sentence(),
    description: faker.commerce.productDescription(),
    body: faker.lorem.sentence({ min: 5, max: 30 }),
    tagList: ['qa'],
  };
}
