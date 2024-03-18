"use server"
import { prisma } from '@/prisma'

export async function addShift(eventId: number, maxResponseTime: number, mealArtistId: number, requestId: number) {
  return await prisma.shift.create({
    data: {
      eventId,
      maxResponseTime,
      mealArtistId,
      requestId
    }
  });
}
