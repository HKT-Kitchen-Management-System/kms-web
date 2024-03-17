import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const deleteAll = async () => {
    await prisma.customer.deleteMany();
    await prisma.user.deleteMany();
    await prisma.event.deleteMany();
    await prisma.location.deleteMany();
    await prisma.menu.deleteMany();
    await prisma.order.deleteMany();
    await prisma.request.deleteMany();
    await prisma.shift.deleteMany();
}

export default deleteAll;