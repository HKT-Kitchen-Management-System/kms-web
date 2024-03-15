"use server"
import { PrismaClient } from '@prisma/client';
import type * as Types from '@/types'
const prisma = new PrismaClient();

export async function addEvent(start: Date, end: Date | null, locationId: number | null, type: Types.EventType) {
  return await prisma.event.create({
    data: {
      start,
      end,
      locationId,
      type
    }
  });
}
