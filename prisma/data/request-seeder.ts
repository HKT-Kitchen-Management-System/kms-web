import range from "lodash/range";
import { faker } from "@faker-js/faker";
import { Status, RequestType } from "@prisma/client"
import Seeder from "./seeder";


class requestSeed extends Seeder {
    constructor(count: number = 10) {
      super(count);
      this.count = count;
      this.createData();
    }
    createData() {
        range(this.count).forEach(() => {
          this._data.push({
            lastModified: faker.date.anytime(),
            status: faker.helpers.arrayElement([Status.PENDING, Status.APPROVED, Status.REJECTED, Status.WITHDRAWN] as const),
            type: faker.helpers.arrayElement([RequestType.ORDER, RequestType.SHIFT, RequestType.MENU] as const),
          });
        });
    }
}
export default requestSeed;