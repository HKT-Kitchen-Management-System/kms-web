import range from "lodash/range";
import { faker } from "@faker-js/faker";
import { State } from "@prisma/client";

import Seeder from "./seeder";


class locationSeed extends Seeder {
    constructor(count: number = 10) {
      super(count);
      this.count = count;
      this.createData();
    }
    createData() {
        range(this.count).forEach(() => {
          this._data.push({
            description: faker.lorem.words(5),
            city: faker.lorem.words(5),
            postCode: faker.number.int(),
            state: faker.helpers.arrayElement([State.ACT, State.NSW] as const),
            street: faker.lorem.words(5),
            lat: faker.number.float(),
            lng: faker.number.float(),
            lastModified: faker.date.anytime(),
          });
        });
    }
}

export default locationSeed;