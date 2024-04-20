"use server"
import { prisma } from '@/prisma'
import { Prisma } from '@prisma/client';
import { Services } from '.';

export async function addRequest(params: any) {
  return await prisma.request.create({
    data: { ...params }
  });
}

export async function updateRequestStatus(requestId: number, status: Prisma.RequestGetPayload<{}>['status'], orderId?: number) {
  console.log('updateRequestStatus', status)
  console.log('requestId', requestId)
  await prisma.request.update({
    where: {
      id: requestId
    },
    data: {
      status: `${status}`
    }
  })
  if (!orderId) {
    return
  }
  const request = await prisma.request.findUnique({ where: { id: requestId } })
  if (!request) {
    console.error('Request not found', requestId)
    return
  }

  if (request.type === 'SHIFT' && request.status === 'APPROVED') {
    await Services.Order.onSetMealArtistAvailable(orderId)
  }
  await Services.Shift.handleMealAristAvailabilityChange(orderId, status)
}
