"use server"
import type * as Types from '@/types'
import { prisma } from '@/prisma'

export async function addOrder(params: Types.OrderCreateInputObject) {
  return await prisma.order.create({
    data: { ...params }
  });
}

export async function getOrders() {
  return await prisma.order.findMany();
}

export async function getById(id: number) {
  return await prisma.order.findUnique({
    where: { id }
  });
}
