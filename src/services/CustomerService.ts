"use server"
import { PrismaClient } from '@prisma/client';
import type * as Types from '@/types'
const prisma = new PrismaClient();

export async function addCustomer(params: Types.CustomerCreateInputObject) {
  return await prisma.customer.create({
    data: { ...params }
  });
}

