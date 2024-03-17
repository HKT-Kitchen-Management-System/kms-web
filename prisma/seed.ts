import { PrismaClient } from "@prisma/client";

import deleteAll from "./operations/delete-all"

import customerSeed from "./data/customer-seeder";
import orderSeed from "./data/order-seeder";
import eventSeed from "./data/event-seeder";
import shiftsSeed from "./data/shift-seeder";
import requestSeed from "./data/request-seeder";
import { request } from "http";

const prisma = new PrismaClient();

const main = async () => {
  // Ensure node environment is development so production data is not accidently deleted
  if (process.env.NODE_ENV !== "development") {
    return;
  }
    try {
      // WARNING, deletes ALL data on DB
      deleteAll();

      const customers = new customerSeed();
      const orders = new orderSeed();
      const events = new eventSeed();
      const shifts = new shiftsSeed();
      const requests = new requestSeed();

      // Request customer data and commit it on the database
      for (const customer of customers.data) {
        await prisma.customer.create({
          data: {
            ...(customer as any),
            orders: {
              create: orders.data,
              events: {
                create: events.data,
                // TODO: Ensure shifts are either an event, or a shift
                shifts: {
                  create: shifts.data,
                },
              },
              requests: {
                create: requests.data,
                // TODO: Ensure shifts belong to orders
              },
            },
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