"use server"
import { prisma } from '@/prisma'
import { Prisma } from '@prisma/client'
import { Services } from '.'
import { auth } from '@clerk/nextjs'

export async function getShiftsByOrderId(orderId: number) {
  return prisma.shift.findMany({
    where: {
      orderId
    }
  })
}

export async function withdrawCurrentUserFromOrder(orderId: number) {
  const clerkId = auth().userId
  if (!clerkId) {
    throw new Error('User not authenticated')
  }
  const shift = await prisma.shift.findFirst({
    where: {
      orderId,
      mealArtist: {
        clerkId: clerkId
      }
    }
  })
  if (!shift) {
    throw new Error('Shift not found')
  }
  await Services.Request.updateRequestStatus(shift?.requestId, 'WITHDRAWN')
}

export async function getActiveShiftsByMealArtistId(clerkId: string) {
  return prisma.shift.findMany({
    where: {
      mealArtist: {
        clerkId: clerkId
      },
      AND: {
        order: {
          status: {
            notIn: ['COMPLETED', 'TERMINATED', 'NEW']
          },
          AND: {
            selectedMenus: {
              none: {
                items: {
                  some: {
                    mealArtists: {
                      some: {
                        clerkId: clerkId
                      }
                    }
                  }
                }
              }
            }
          }
        },
      },
    },
    include: {
      request: true,
      event: true,
      mealArtist: true,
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
          },
          AND: {
            selectedMenus: {
              none: {
                items: {
                  some: {
                    mealArtists: {
                      some: {
                        clerkId: clerkId
                      }
                    }
                  }
                }
              }
            }
          }
        },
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
      event: true

    }
  })
}

export async function createShifts(orderId: number) {
  const order = await Services.Order.getById(orderId)
  if (!order) {
    throw new Error('Order not found')
  }
  let mealArtists = await Services.User.getMealArtists()
  if (!mealArtists) {
    return []
  }
  mealArtists = mealArtists.filter((mealArtist) => {
    if (!mealArtist.active) {
      console.log('mealArtist is not active, skipping', mealArtist)
      return false
    }
    return true
  })
  return await Promise.all(mealArtists.map(async (mealArtist) => {
    const orderEventStartDate = new Date(order?.event?.start ?? new Date());
    const twoHoursBeforeStartDate = new Date(orderEventStartDate.getTime() - (2 * 60 * 60 * 1000));
    const event = await prisma.event.create({
      data: {
        start: twoHoursBeforeStartDate,
        end: new Date(),
        type: 'SHIFT',
      },
    });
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

export async function deleteShifts(orderId: number) {
  console.log('deleteShifts', orderId)
  return prisma.shift.deleteMany({
    where: {
      orderId
    }
  })
}
