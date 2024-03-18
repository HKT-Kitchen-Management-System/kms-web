import { MealCreateInputObject, UserCreateInputObject } from "@/types";
import { Event, Order, PrismaClient, Request, User } from "@prisma/client";
import { fakeCustomer, fakeEvent, fakeMeal, fakeOrder, fakeUser } from "../types/fake-data1";
import deleteAll from "./operations/delete-all";

// Initialize Prisma client
const prisma = new PrismaClient();

/**
 * Creates users along with their associated meals.
 * @returns Promise<User[]> Array of created users
 */
async function createUsersWithMeals(): Promise<User[]> {
  const users: User[] = [];
  for (let i = 0; i < 10; i++) {
    const meals: MealCreateInputObject[] = [];
    // Create 10 meals for each user
    for (let j = 0; j < 10; j++) {
      const meal: MealCreateInputObject = fakeMeal();
      meals.push(meal);
    }
    const user: UserCreateInputObject = {
      ...fakeUser(),
      meals: { create: meals }
    };
    // Create user with associated meals
    const userRes = await prisma.user.create({ data: user });
    users.push(userRes);
  }
  return users;
}

/**
 * Creates orders with shifts for given users.
 * @param users Array of users
 * @returns Promise<Order[]> Array of created orders
 */
async function createOrdersWithShifts(users: User[]): Promise<Order[]> {
  const orders: Order[] = [];
  for (let i = 0; i < 10; i++) {
    const orderData = fakeOrder();
    // Create order with associated customer
    const order = await prisma.order.create({
      data: {
        ...orderData,
        customer: { create: fakeCustomer() },
      },
    });
    orders.push(order);
    // Create shifts for the order
    await createShiftsForOrder(users[i], order);
    // Update the order with the eventId
    const event = await prisma.event.findFirst({
      where: { orderId: order.id },
    });
    if (event) {
      await prisma.order.update({
        where: { id: order.id },
        data: { event: { connect: { id: event.id } } },
      });
    }
  }
  return orders;
}

/**
 * Creates shifts for a given user and order.
 * @param user User assigned to the shifts
 * @param order Order associated with the shifts
 */
async function createShiftsForOrder(user: User, order: Order): Promise<void> {
  // Create one event for the order
  const eventRes = await prisma.event.create({
    data: {
      start: fakeEvent().start,
      end: fakeEvent().end,
      type: 'SHIFT',
      order: { connect: { id: order.id } },
    },
  });

  // Create shifts for the order
  const shiftRequests: Request[] = [];
  for (let i = 0; i < 3; i++) {
    const shiftRes = await prisma.request.create({
      data: {
        status: 'APPROVED',
        type: 'SHIFT',
        order: { connect: { id: order.id } },
      },
    });
    shiftRequests.push(shiftRes);
  }
  for (let i = 0; i < 3; i++) {
    const shiftRes = await prisma.request.create({
      data: {
        status: 'PENDING',
        type: 'SHIFT',
        order: { connect: { id: order.id } },
      },
    });
    shiftRequests.push(shiftRes);
  }
  for (let i = 0; i < 3; i++) {
    const shiftRes = await prisma.request.create({
      data: {
        status: 'REJECTED',
        type: 'SHIFT',
        order: { connect: { id: order.id } },
      },
    });
    shiftRequests.push(shiftRes);
  }

  // Connect shifts to the single event and create shift records
  for (let i = 0; i < shiftRequests.length; i++) {
    await prisma.shift.create({
      data: {
        event: { connect: { id: eventRes.id } },
        request: { connect: { id: shiftRequests[i].id } },
        order: { connect: { id: order.id } },
        mealArtist: { connect: { id: user.id } },
        maxResponseTime: 10
      }
    });
  }
}

/**
 * Main function to seed data.
 */
async function main() {
  try {
    if (process.env.NODE_ENV !== "development") {
      return;
    }
    // Delete existing data
    await deleteAll();
    // Create users with meals
    const users = await createUsersWithMeals();
    // Create orders with shifts for users
    const orders = await createOrdersWithShifts(users);
    console.log("Seed data inserted successfully");
  } catch (e) {
    console.error(e);
  } finally {
    // Disconnect Prisma client
    await prisma.$disconnect();
  }
}

// Execute main function and handle errors
main().catch(async (e) => {
  console.error(e);
  if (e.stack) {
    console.error("Stack trace:", e.stack);
  }
  await prisma.$disconnect();
  process.exit(1);
});
