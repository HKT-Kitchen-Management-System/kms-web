import { faker } from '@faker-js/faker';
import { EventType, OrderStatus, RequestType, Role, State, Status, UserType } from '@prisma/client';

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
    orderId: faker.number.int(),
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
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email(),
    internationalPhone: faker.phone.number(),
    role: faker.helpers.arrayElement([Role.MEMBER, Role.ADMINISTRATOR, Role.MANAGER, Role.GUEST] as const),
    lastModified: faker.date.anytime(),
    picture: faker.image.avatar(),
    specialty: faker.lorem.words(5),
    type: faker.helpers.arrayElement([UserType.USER, UserType.SYSTEM, UserType.MEAL_ARTIST] as const),
  };
}
export function fakeUserWithMeals() {
  return {
    active: true,
    id: faker.number.int(),
    clerkId: faker.lorem.words(5),
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email(),
    internationalPhone: faker.phone.number(),
    role: faker.helpers.arrayElement([Role.MEMBER, Role.ADMINISTRATOR, Role.MANAGER, Role.GUEST] as const),
    lastModified: faker.date.anytime(),
    picture: faker.image.avatar(),
    specialty: faker.lorem.words(5),
    type: faker.helpers.arrayElement([UserType.USER, UserType.SYSTEM, UserType.MEAL_ARTIST] as const),
    meals: [fakeMeal(), fakeMeal(), fakeMeal()]
  };
}
export function fakeUserComplete() {
  return {
    active: true,
    id: faker.number.int(),
    clerkId: faker.lorem.words(5),
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email(),
    internationalPhone: faker.phone.number(),
    role: faker.helpers.arrayElement([Role.MEMBER, Role.ADMINISTRATOR, Role.MANAGER, Role.GUEST] as const),
    lastModified: faker.date.anytime(),
    picture: faker.image.avatar(),
    specialty: faker.lorem.words(5),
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
    end: faker.date.anytime(),
    locationId: faker.number.int(),
    notes: faker.lorem.words(5),
    start: faker.date.anytime(),
    orderId: faker.number.int(),
    lastModified: new Date(),
    type: faker.helpers.arrayElement([EventType.ORDER, EventType.SHIFT] as const),
    location: fakeLocationComplete(),
  };
}
export function fakeMeal() {
  return {
    origin: faker.location.country(),
    description: faker.lorem.words(5),
    name: faker.person.fullName(),
    quantity: faker.number.int({ max: 1000 }),
    picture: faker.image.url(),
  };
}
export function fakeMealComplete() {
  return {
    id: faker.number.int(),
    description: faker.lorem.words(5),
    origin: faker.location.country(),
    name: faker.person.fullName(),
    quantity: faker.number.int(),
    lastModified: new Date(),
    picture: faker.image.url(),
    mealArtists: [fakeUserComplete(), fakeUserComplete(), fakeUserComplete()]
  };
}
export function fakeShift() {
  return {
    maxResponseTime: faker.number.int({ max: 1000 }),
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
    mealArtist: fakeUserWithMeals(),
    request: fakeRequestComplete(),
    event: fakeEventComplete(),
  };
}
export function fakeOrder() {
  return {
    numberOfPeople: faker.number.int({ max: 1000 }),
    status: faker.helpers.arrayElement([OrderStatus.NEW, OrderStatus.WAITING, OrderStatus.IN_PROGRESS, OrderStatus.COMPLETED, OrderStatus.TERMINATED] as const),
    message: faker.lorem.words(5),
    minMealArtistsRequired: faker.number.int({ min: 0, max: 10 }),
    dietaryRequirements: faker.lorem.words(5),
  };
}
export function fakeOrderComplete() {
  return {
    notes: faker.lorem.words(5),
    id: faker.number.int({ max: 1000 }),
    numberOfPeople: faker.number.int({ max: 1000 }),
    selectedMenuId: faker.number.int({ max: 1000 }),
    customerId: faker.number.int({ max: 1000 }),
    eventId: faker.number.int({ max: 1000 }),
    lastModified: new Date(),
    minMealArtistsRequired: faker.number.int({ min: 0, max: 10 }),
    status: faker.helpers.arrayElement([OrderStatus.NEW, OrderStatus.WAITING, OrderStatus.IN_PROGRESS, OrderStatus.COMPLETED, OrderStatus.TERMINATED, OrderStatus.READY] as const),
    message: faker.lorem.words(5),
    dietaryRequirements: faker.lorem.words(5),
  };
}
export function fakeOrderCompleteWithEventAndShifts() {
  return {
    notes: faker.lorem.words(5),
    shifts: [fakeShiftComplete(), fakeShiftComplete(), fakeShiftComplete()],
    id: faker.number.int({ max: 1000 }),
    event: fakeEventComplete(),
    numberOfPeople: faker.number.int({ max: 1000 }),
    selectedMenuId: faker.number.int({ max: 1000 }),
    customerId: faker.number.int({ max: 1000 }),
    eventId: faker.number.int({ max: 1000 }),
    lastModified: new Date(),
    minMealArtistsRequired: faker.number.int({ min: 0, max: 10 }),
    status: faker.helpers.arrayElement([OrderStatus.NEW, OrderStatus.WAITING, OrderStatus.IN_PROGRESS, OrderStatus.COMPLETED, OrderStatus.TERMINATED, OrderStatus.READY] as const),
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
