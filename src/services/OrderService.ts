"use server"
import { PrismaClient } from '@prisma/client';
import type * as Types from '@/types'
const prisma = new PrismaClient();

export async function addOrder(customerId: number, eventId: number, numberOfPeople: number, selectedMenuId: number | null, requestId: number | null, status: Types.OrderStatus) {
  return await prisma.order.create({
    data: {
      customerId,
      eventId,
      numberOfPeople,
      selectedMenuId,
      requestId,
      status
    }
  });
}
