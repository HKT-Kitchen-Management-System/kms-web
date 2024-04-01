"use server"
import { prisma } from '@/prisma'

export async function getShiftsByOrderId(orderId: number) {
  return prisma.shift.findMany({
    where: {
      orderId
    }
  })
}
