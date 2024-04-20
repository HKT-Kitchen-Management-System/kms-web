"use server"
import { prisma } from '@/prisma'
import { Prisma, User } from '@prisma/client'
import { Services } from '.'
import { auth } from '@clerk/nextjs'
import { OrderWithMenuOptionsAndShifts } from '@/types'
import AvailabilityChangeEmail, { AvailabilityChangeEmailProps } from '@/components/templates/AvailabilityChangeEmail'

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
  await Services.Request.updateRequestStatus(shift?.requestId, 'WITHDRAWN', orderId)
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
    return await createShiftForMealArtist(order, mealArtist)
  }))
}

export async function createShiftForMealArtist(order: OrderWithMenuOptionsAndShifts, mealArtist: User) {
  const orderId = order.id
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
      // order: { connect: { id: orderId } },
    }
  })
  const input: Prisma.ShiftCreateInput = {
    event: { connect: { id: event.id } },
    request: { connect: { id: request.id } },
    order: { connect: { id: orderId } },
    mealArtist: { connect: { id: mealArtist.id } },
    maxResponseTime: 10
  }
  const newShift = await prisma.shift.create({ data: input })
  const newOrder = await Services.Order.getById(newShift.orderId)
  if (!newOrder) {
    throw new Error('Failed to create shift')
  }
  return newOrder.shifts.find((shift) => shift.id === newShift.id)

}

export async function deleteShifts(orderId: number) {
  console.log('deleteShifts', orderId)
  return prisma.shift.deleteMany({
    where: {
      orderId
    }
  })
}

export async function handleMealAristAvailabilityChange(orderId: number, status: string) {
  const currentUserIsMealArtist = await Services.User.currentUserIsMealArtist()
  console.log('currentUserIsMealArtist', currentUserIsMealArtist)
  const order = await Services.Order.getById(orderId)
  if (!currentUserIsMealArtist) {
    console.log('Not a meal artist, skipping availability change')
    return
  }
  if (!order) {
    return
  }
  const currentUserName = await Services.User.currentUserName()
  if (!currentUserName) {
    return
  }
  const coordinators = await Services.User.getCoordinators()
  for (const coordinator of coordinators) {
    const emailProps: AvailabilityChangeEmailProps = {
      order,
      name: coordinator.firstName,
      mealArtistName: currentUserName,
      status
    }
    const emailTemplate = AvailabilityChangeEmail(emailProps)
    const subject = `Meal Artist Availability Change: ${currentUserName}`
    const to = coordinator.email
    if (!to) {
      console.error('Coordinator does not have email', coordinator)
      continue
    }
    await Services.Email.send(emailTemplate, subject, to, 'HKT Kitchen Management System')
  }
}
