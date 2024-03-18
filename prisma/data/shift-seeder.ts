import range from "lodash/range";
import { faker } from "@faker-js/faker";

import Seeder from "./seeder";


class shiftsSeed extends Seeder {
    constructor(count: number = 10) {
      super(count);
      this.count = count;
      this.createData();
    }
    createData() {
        range(this.count).forEach(() => {
          this._data.push({
            maxResponseTime: faker.number.int(),
            lastModified: faker.date.anytime(),
          });
        });
    }
}

export default shiftsSeed;