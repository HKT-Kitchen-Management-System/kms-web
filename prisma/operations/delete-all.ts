import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const deleteAll = async () => {
  await prisma.shift.deleteMany({});
  await prisma.event.deleteMany({});
  await prisma.request.deleteMany({});
  await prisma.order.deleteMany({});
  await prisma.user.deleteMany({});
  await prisma.customer.deleteMany({});
}

export default deleteAll;
