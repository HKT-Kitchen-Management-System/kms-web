import { Role, UserType, State, Status, OrderStatus, RequestType, EventType } from '@prisma/client';
import { faker } from '@faker-js/faker';
import Decimal from 'decimal.js';



export function fakeLocation() {
  return {
    description: faker.lorem.words(5),
    city: faker.lorem.words(5),
    postCode: faker.number.int(),
    state: faker.helpers.arrayElement([State.ACT, State.NSW] as const),
    street: faker.lorem.words(5),
    lat: faker.number.float(),
    lng: faker.number.float(),
  };
}
export function fakeLocationComplete() {
  return {
    id: faker.number.int(),
    description: faker.lorem.words(5),
    city: faker.lorem.words(5),
    postCode: faker.number.int(),
    state: faker.helpers.arrayElement([State.ACT, State.NSW] as const),
    street: faker.lorem.words(5),
    lat: faker.number.float(),
    lng: faker.number.float(),
    lastModified: new Date(),
  };
}
export function fakeNotification() {
  return {
    message: faker.lorem.words(5),
  };
}
export function fakeNotificationComplete() {
  return {
    id: faker.number.int(),
    message: faker.lorem.words(5),
    toId: faker.number.int(),
    lastModified: new Date(),
  };
}
export function fakeRequest() {
  return {
    status: faker.helpers.arrayElement([Status.PENDING, Status.APPROVED, Status.REJECTED, Status.WITHDRAWN] as const),
    type: faker.helpers.arrayElement([RequestType.ORDER, RequestType.SHIFT, RequestType.MENU] as const),
  };
}
export function fakeRequestComplete() {
  return {
    id: faker.number.int(),
    lastModified: new Date(),
    status: faker.helpers.arrayElement([Status.PENDING, Status.APPROVED, Status.REJECTED, Status.WITHDRAWN] as const),
    orderId: undefined,
    type: faker.helpers.arrayElement([RequestType.ORDER, RequestType.SHIFT, RequestType.MENU] as const),
  };
}
export function fakeCustomer() {
  return {
    email: faker.internet.email(),
    name: faker.person.fullName(),
  };
}
export function fakeCustomerComplete() {
  return {
    id: faker.number.int(),
    email: faker.internet.email(),
    name: faker.person.fullName(),
    lastModified: new Date(),
  };
}
export function fakeUser() {
  return {
    clerkId: faker.lorem.words(5),
    firstName: undefined,
    lastName: undefined,
    email: undefined,
    internationalPhone: undefined,
    lastModified: faker.date.anytime(),
    picture: undefined,
    specialty: undefined,
    type: faker.helpers.arrayElement([UserType.USER, UserType.SYSTEM, UserType.MEAL_ARTIST] as const),
  };
}
export function fakeUserComplete() {
  return {
    id: faker.number.int(),
    clerkId: faker.string.uuid(),
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: undefined,
    internationalPhone: undefined,
    role: faker.helpers.arrayElement([Role.MEMBER, Role.MANAGER, Role.ADMINISTRATOR] as const),
    lastModified: faker.date.anytime(),
    picture: undefined,
    specialty: undefined,
    type: faker.helpers.arrayElement([UserType.USER, UserType.SYSTEM, UserType.MEAL_ARTIST] as const),
  };
}
export function fakeEvent() {
  return {
    end: undefined,
    start: faker.date.anytime(),
    type: faker.helpers.arrayElement([EventType.ORDER, EventType.SHIFT] as const),
  };
}
export function fakeEventComplete() {
  return {
    id: faker.number.int(),
    end: undefined,
    locationId: undefined,
    start: faker.date.anytime(),
    orderId: faker.number.int(),
    lastModified: new Date(),
    type: faker.helpers.arrayElement([EventType.ORDER, EventType.SHIFT] as const),
  };
}
export function fakeMeal() {
  return {
    description: faker.lorem.words(5),
    name: faker.person.fullName(),
    quantity: faker.number.int(),
    picture: faker.lorem.words(5),
  };
}
export function fakeMealComplete() {
  return {
    id: faker.number.int(),
    description: faker.lorem.words(5),
    name: faker.person.fullName(),
    quantity: faker.number.int(),
    lastModified: new Date(),
    picture: faker.lorem.words(5),
  };
}
export function fakeShift() {
  return {
    maxResponseTime: faker.number.int(),
  };
}
export function fakeShiftComplete() {
  return {
    id: faker.number.int(),
    maxResponseTime: faker.number.int(),
    orderId: faker.number.int(),
    eventId: faker.number.int(),
    mealArtistId: faker.number.int(),
    requestId: faker.number.int(),
    lastModified: new Date(),
  };
}
export function fakeOrder() {
  return {
    numberOfPeople: faker.number.int(),
    status: faker.helpers.arrayElement([OrderStatus.NEW, OrderStatus.WAITING, OrderStatus.IN_PROGRESS, OrderStatus.COMPLETED, OrderStatus.TERMINATED] as const),
    message: faker.lorem.words(5),
    dietaryRequirements: faker.lorem.words(5),
  };
}
export function fakeOrderComplete() {
  return {
    id: faker.number.int(),
    numberOfPeople: faker.number.int(),
    selectedMenuId: undefined,
    customerId: faker.number.int(),
    lastModified: new Date(),
    status: faker.helpers.arrayElement([OrderStatus.NEW, OrderStatus.WAITING, OrderStatus.IN_PROGRESS, OrderStatus.COMPLETED, OrderStatus.TERMINATED] as const),
    message: faker.lorem.words(5),
    dietaryRequirements: faker.lorem.words(5),
  };
}
export function fakeMenu() {
  return {
    description: faker.lorem.words(5),
    name: faker.person.fullName(),
    lowPrice: faker.number.float(),
    highPrice: faker.number.float(),
    price: faker.number.float(),
  };
}
export function fakeMenuComplete() {
  return {
    id: faker.number.int(),
    description: faker.lorem.words(5),
    name: faker.person.fullName(),
    lowPrice: faker.number.float(),
    highPrice: faker.number.float(),
    price: faker.number.float(),
    requestId: undefined,
    lastModified: new Date(),
  };
}
export function fakeMenuOptionPosition() {
  return {
    position: faker.lorem.words(5),
  };
}
export function fakeMenuOptionPositionComplete() {
  return {
    id: faker.number.int(),
    position: faker.lorem.words(5),
    menuId: faker.number.int(),
    orderId: faker.number.int(),
  };
}
export function fakeMealPosition() {
  return {
    position: faker.lorem.words(5),
  };
}
export function fakeMealPositionComplete() {
  return {
    id: faker.number.int(),
    position: faker.lorem.words(5),
    mealId: faker.number.int(),
    menuId: faker.number.int(),
  };
}
