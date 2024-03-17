import range from "lodash/range";
import { faker } from "@faker-js/faker";
import { EventType } from "@prisma/client";

import Seeder from "./seeder";


class eventSeed extends Seeder {
    constructor(count: number = 10) {
      super(count);
      this.count = count;
      this.createData();
    }
    createData() {
        range(this.count).forEach(() => {
          this._data.push({
            end: undefined,
            start: faker.date.anytime(),
            lastModified: faker.date.anytime(),
            type: faker.helpers.arrayElement([EventType.ORDER, EventType.SHIFT] as const),
          });
        });
    }
}

export default eventSeed;