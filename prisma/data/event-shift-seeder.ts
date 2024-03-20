import range from "lodash/range";
import { faker } from "@faker-js/faker";
import { EventType } from "@prisma/client";

import Seeder from "./seeder";


class eventShiftSeed extends Seeder {
    constructor(count: number = 10) {
      super(count);
      this.count = count;
      this.createData();
    }
    createData() {
        range(this.count).forEach(() => {
          this._data.push({
            end: faker.date.anytime(),
            start: faker.date.anytime(),
            lastModified: faker.date.anytime(),
            type: faker.helpers.arrayElement([EventType.SHIFT] as const),
          });
        });
    }
}

export default eventShiftSeed;