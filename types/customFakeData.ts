import { faker } from '@faker-js/faker';

export function fakeMeal() {
  return {
    name: faker.lorem.words({ min: 1, max: 5 }),
    description: faker.lorem.words({ min: 10, max: 30 }),
  }
}

export function fakeMenuWithItems() {
  return {
    id: faker.random.numeric(3),
    description: faker.lorem.words({ min: 10, max: 30 }),
    name: faker.lorem.words({ min: 1, max: 5 }),
    lowPrice: faker.number.float({ min: 10, max: 100 }),
    highPrice: faker.number.float({ min: 10, max: 100 }),
    price: faker.number.float({ min: 10, max: 100 }),
    lastModified: faker.date.anytime(),
    items: faker.helpers.multiple(fakeMeal, { count: { min: 3, max: 10 } })
  };
}
export function fakeMenusWithItems() {
  return faker.helpers.multiple(fakeMenuWithItems, { count: 20 });
}
