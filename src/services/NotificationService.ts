"use server"
import { PrismaClient } from '@prisma/client';
import type * as Types from '@/types'
const prisma = new PrismaClient();

export async function addNotification(message: string, toId: number) {
  return await prisma.notification.create({
    data: {
      message,
      toId
    }
  });
}
