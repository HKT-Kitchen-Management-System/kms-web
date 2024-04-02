import { Order, PrismaClient, Request, User } from "@prisma/client";
import { faker } from '@faker-js/faker';

import { fakeCustomer, fakeEvent, fakeMeal, fakeOrder, fakeUser } from "../types/fake-data1";
import deleteAll from "./operations/delete-all";

/** 
* @description REPLACE THIS WITH THE CLERK ID OF THE TEST MEAL ARTIST IN YOUR CLERK INSTANCE, then you can sign in as the test meal artist which will have some orders and shifts assigned to them
 **/
const TEST_MEAL_ARTIST_CLERK_ID = 'user_2eXdRp1ynPx9CT56yZI0hNDoEbg';
const TEST_CUSTOMER_NAME = 'Test Customer';
const CREATE_TEST_DATA = true;

// Initialize Prisma client
const prisma = new PrismaClient();

/**
 * Creates users along with their associated meals.
 * @returns Promise<User[]> Array of created users
 */
async function createUsersWithMeals(): Promise<User[]> {
  const users: User[] = [];
  for (let i = 0; i < 10; i++) {
    const meals: any[] = [];
    // Create 10 meals for each user
    for (let j = 0; j < 10; j++) {
      const meal: any = fakeMeal();
      meals.push(meal);
    }
    const user: any = {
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
    } else {
      await prisma.order.update({
        where: { id: order.id },
        data: { event: { create: fakeEvent() } },
      })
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
      },
    });
    shiftRequests.push(shiftRes);
  }
  for (let i = 0; i < 3; i++) {
    const shiftRes = await prisma.request.create({
      data: {
        status: 'PENDING',
        type: 'SHIFT',
      },
    });
    shiftRequests.push(shiftRes);
  }
  for (let i = 0; i < 3; i++) {
    const shiftRes = await prisma.request.create({
      data: {
        status: 'REJECTED',
        type: 'SHIFT',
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

async function createTestMealArtist() {
  const meals: any[] = [];
  // Create 10 meals for each user
  for (let j = 0; j < 10; j++) {
    const meal: any = fakeMeal();
    meals.push(meal);
  }
  return await prisma.user.create({
    data: {
      clerkId: TEST_MEAL_ARTIST_CLERK_ID,
      email: faker.internet.email(),
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      internationalPhone: faker.phone.number(),
      role: 'MEMBER',
      type: 'MEAL_ARTIST',
      meals: { create: meals }
    }
  })
}

async function createTestCustomer() {
  return await prisma.customer.create({
    data: {
      ...fakeCustomer(),
      name: TEST_CUSTOMER_NAME
    }
  })
}

async function createTestOrder(id: number) {
  return await prisma.order.create({
    data: {
      ...fakeOrder(),
      customer: { connect: { id } }
    }
  })
}

async function createTestShift(orderId: number, mealArtistId: number, eventId: number) {
  return await prisma.shift.create({
    data: {
      order: { connect: { id: orderId } },
      mealArtist: { connect: { id: mealArtistId } },
      maxResponseTime: 10,
      event: { connect: { id: eventId } },
      request: { create: { status: 'PENDING', type: 'SHIFT' } }
    }
  })
}

async function createTestEvent(orderId: number) {
  return await prisma.event.create({
    data: {
      start: new Date(),
      end: new Date(),
      type: 'SHIFT',
      order: { connect: { id: orderId } }
    }
  })
}


async function createTestData() {
  const mealArtist = await createTestMealArtist();
  const customer = await createTestCustomer();
  const order = await createTestOrder(customer.id);
  const event = await createTestEvent(order.id);
  const shift = await createTestShift(order.id, mealArtist.id, event.id);
  console.log('Meal artist:', mealArtist);
  console.log('Customer:', customer);
  console.log('Order:', order);
  console.log('Event:', event);
  console.log('Shift:', shift);
}

/**
 * Main function to seed data.
 */
async function main() {
  try {
    if (process.env.NODE_ENV !== "development") {
      console.error("Seeding is only allowed in development environment.");
      return;
    }


    // Delete existing data
    await deleteAll();
    // Create users with meals
    const users = await createUsersWithMeals();
    // Create orders with shifts for users
    await createOrdersWithShifts(users);

    if (CREATE_TEST_DATA) {
      await createTestData();
    }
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
