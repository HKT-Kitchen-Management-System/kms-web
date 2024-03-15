"use server"
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export async function addCustomer(email: string, name: string) {
  console.log('addCustomer', email, name);
  return await prisma.customer.create({
    data: {
      email,
      name
    }
  });
}

