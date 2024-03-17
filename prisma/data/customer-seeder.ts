import Seeder from "./seeder";
import { faker } from "@faker-js/faker";
import range from "lodash/range";

class customerSeed extends Seeder {
  constructor(count: number = 10) {
    super(count);
    this.count = count;
    this.createData();
  }
    createData() {
        range(this.count).forEach(() => {
            this._data.push({
                email: faker.internet.email(),
                name: faker.person.fullName(),
                lastModified: faker.date.anytime(),
            });
        });
    }
}

export default customerSeed;