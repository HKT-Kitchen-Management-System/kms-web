"use server"
import { prisma } from '@/prisma'
import { Prisma } from '@prisma/client';

export async function addRequest(params: any) {
  return await prisma.request.create({
    data: { ...params }
  });
}

export async function updateRequestStatus(requestId: number, status: string) {
  console.log("updateRequestStatus")
  return prisma.request.update({
    where: {
      id: requestId
    },
    data: {
      status: `${status as Prisma.RequestGetPayload<{}>[`status`]}`
    }
  })
}
