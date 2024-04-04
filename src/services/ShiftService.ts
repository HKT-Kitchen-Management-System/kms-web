"use server"
import { prisma } from '@/prisma'
import { Prisma } from '@prisma/client'
import { Services } from '.'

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
            in: ['WAITING']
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

export async function createShifts(orderId: number) {
  const mealArtists = await Services.User.getMealArtists()
  if (!mealArtists) {
    return []
  }
  return await Promise.all(mealArtists.map(async (mealArtist) => {
    const event = await prisma.event.create({
      data: {
        start: new Date(),
        end: new Date(),
        type: 'SHIFT',
      },
    });
    console.log('event', event)
    if (!event) {
      throw new Error('Failed to create event')
    }

    const request = await prisma.request.create({
      data: {
        type: 'SHIFT',
        status: 'PENDING',
      }
    })
    const input: Prisma.ShiftCreateInput = {
      event: { connect: { id: event.id } },
      request: { connect: { id: request.id } },
      order: { connect: { id: orderId } },
      mealArtist: { connect: { id: mealArtist.id } },
      maxResponseTime: 10
    }
    return await prisma.shift.create({ data: input })
  }))
}
