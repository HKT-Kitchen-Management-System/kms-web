"use server"
import { prisma } from '@/prisma'

export async function getShiftsByOrderId(orderId: number) {
  return prisma.shift.findMany({
    where: {
      orderId
    }
  })
}

export async function getShiftsByMealArtistId(clerkId: string) {
  return prisma.shift.findMany({
    where: {
      mealArtist: {
        clerkId: clerkId
      },
      AND: {
        order: {
          status: {
            in: ['NEW', 'WAITING', 'IN_PROGRESS']
          }
        }
      },
    },
    include: {
      request: true,
      event: true,
      mealArtist: true,
    }

  })
}
