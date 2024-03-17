import { PrismaClient } from "@prisma/client";
import customerSeed from "./data/customer-seeder";
import orderSeed from "./data/order-seeder";
// import customerSeed from "./data/customer-seeder";
// import customerSeed from "./data/customer-seeder";
// import customerSeed from "./data/customer-seeder";
// import customerSeed from "./data/customer-seeder";

const prisma = new PrismaClient();

const main = async () => {
    try {
        await prisma.customer.deleteMany();
        await prisma.user.deleteMany();
        await prisma.event.deleteMany();
        await prisma.location.deleteMany();
        await prisma.menu.deleteMany();
        await prisma.order.deleteMany();
        await prisma.request.deleteMany();
        await prisma.shift.deleteMany();
    
        const customers = new customerSeed();
        const order = new orderSeed();
    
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