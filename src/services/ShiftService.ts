"use server"
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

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
