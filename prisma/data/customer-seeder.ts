import Seeder from "./seeder";
import { faker } from "@faker-js/faker";
import range from "lodash/range";
import { Role, UserType } from "@prisma/client";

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
                firstName: faker.person.firstName(),
                lastName: faker.person.lastName(),
                lastModified: faker.date.anytime(),
                clerkId: faker.string.uuid(),
                type: faker.helpers.arrayElement([UserType.USER] as const),
                role: faker.helpers.arrayElement([Role.GUEST] as const),
                internationalPhone: faker.phone.number(),
                specialty: faker.word.noun(),
            });
        });
    }
}

export default customerSeed;