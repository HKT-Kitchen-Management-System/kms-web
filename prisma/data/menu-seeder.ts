import range from "lodash/range";
import { faker } from "@faker-js/faker";

import Seeder from "./seeder";


class menuSeed extends Seeder {
    constructor(count: number = 10) {
      super(count);
      this.count = count;
      this.createData();
    }
    createData() {
        range(this.count).forEach(() => {
          this._data.push({
            description: faker.lorem.words(5),
            name: faker.person.fullName(),
            lowPrice: faker.number.float(),
            highPrice: faker.number.float(),
            price: faker.number.float(),
            lastModified: faker.date.anytime(),
          });
        });
    }
}
export default menuSeed;