import { faker } from '@faker-js/faker';
import{test,expect} from '../../fixtures/auth';

test('API-05 | Create article', async({authRequest,user})=>{
    const article = {
        title: faker.lorem.sentence(),
        description: faker.commerce.productDescription(),
        body: faker.lorem.sentence({ min: 5, max: 30 }),
        tagList: ['qa'],
    };
    const response=await authRequest.post('articles', {data: {article}});

    expect(response.status()).toBe(201);
    const body=await response.json();
    expect(body.article.slug).toBeTruthy();
    expect(body.article.author.username).toBe(user.username);
    expect(body.article.tagList).toEqual(article.tagList);
    expect(body.article.title).toBe(article.title);
    expect(body.article.description).toBe(article.description);
    expect(body.article.body).toBe(article.body);
} )