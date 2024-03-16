"use server"
import { Order, PrismaClient } from '@prisma/client';
import type * as Types from '@/types'
const prisma = new PrismaClient();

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
