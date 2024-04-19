"use server"
import { prisma } from '@/prisma'
import { Prisma } from '@prisma/client';
import { Services } from '.';

export async function addRequest(params: any) {
  return await prisma.request.create({
    data: { ...params }
  });
}

export async function updateRequestStatus(requestId: number, status: Prisma.RequestGetPayload<{}>['status']) {
  console.log('updateRequestStatus', status)
  await prisma.request.update({
    where: {
      id: requestId
    },
    data: {
      status: `${status}`
    }
  })
  const request = await prisma.request.findUnique({ where: { id: requestId } })
  if (!request) {
    console.error('Request not found', requestId)
    return
  }
  if (!request.orderId) {
    console.error('Request does not have orderId', request)
    return
  }
  if (request.type === 'ORDER' && request.status === 'APPROVED') {
    await Services.Order.onSetMealArtistAvailable(request.orderId)
  }
  await Services.Shift.handleMealAristAvailabilityChange(request.orderId)
}
