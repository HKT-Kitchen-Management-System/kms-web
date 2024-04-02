"use server"
import { prisma } from '@/prisma'
import { Prisma } from '@prisma/client'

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
            in: ['WAITING', 'IN_PROGRESS']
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

export async function getById(id: number) {
  return prisma.shift.findUnique({
    where: {
      id
    },
    include: {
      event: {
        include: {
          location: true
        }
      },

    }
  })
}
