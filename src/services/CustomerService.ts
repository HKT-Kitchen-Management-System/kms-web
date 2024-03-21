"use server"
import { prisma } from '@/prisma'

export async function addCustomer(params: any) {
  return await prisma.customer.create({
    data: { ...params }
  });
}

export async function getById(id: number) {
  return await prisma.customer.findUnique({
    where: { id }
  });
}
