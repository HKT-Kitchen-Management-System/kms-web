import range from "lodash/range";
import { faker } from "@faker-js/faker";
import { OrderStatus } from "@prisma/client";
import Seeder from "./seeder";


class orderSeed extends Seeder {
    constructor(count: number = 10) {
      super(count);
      this.count = count;
      this.createData();
    }
    createData() {
        range(this.count).forEach(() => {
          this._data.push({
              numberOfPeople: faker.number.int(),
              lastModified: faker.date.anytime(),
              status: faker.helpers.arrayElement([OrderStatus.NEW, OrderStatus.WAITING, OrderStatus.IN_PROGRESS, OrderStatus.COMPLETED, OrderStatus.TERMINATED] as const),
              message: faker.lorem.words(5),
              dietaryRequirements: faker.lorem.words(5),
          });
        });
    }
}
export default orderSeed;