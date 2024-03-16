"use server"
import { PrismaClient } from '@prisma/client';
import type * as Types from '@/types'
const prisma = new PrismaClient();

export async function addCustomer(params: Types.CustomerCreateInputObject) {
  return await prisma.customer.create({
    data: { ...params }
  });
}

export async function getById(id: number) {
  return await prisma.customer.findUnique({
    where: { id }
  });
}
