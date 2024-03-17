import { PrismaClient } from "@prisma/client";

import deleteAll from "./operations/delete-all"

import customerSeed from "./data/customer-seeder";
import orderSeed from "./data/order-seeder";
// import customerSeed from "./data/customer-seeder";
// import customerSeed from "./data/customer-seeder";
// import customerSeed from "./data/customer-seeder";
// import customerSeed from "./data/customer-seeder";

const prisma = new PrismaClient();

const main = async () => {
  // Ensure node environment is development so production data is not accidently deleted
  if (process.env.NODE_ENV !== "development") {
    return;
  }
    try {
      deleteAll();
      const customers = new customerSeed();
      const order = new orderSeed();
      // Request customer data and commit it on the database
      for (const customer of customers.data) {
        await prisma.user.create({
          data: {
            ...(customer as any),
          },
        });
  
      }
    }
    catch(e) {
      console.error(e);
    }
}

main()
    .catch(async (e) => {
    console.error(e);
    if (e.stack) {
        console.error("Stack trace:", e.stack);
    }
    await prisma.$disconnect();
    process.exit(1);
    })
    .finally(async () => {
    await prisma.$disconnect();
    })