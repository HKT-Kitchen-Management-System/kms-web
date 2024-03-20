"use server"
import { prisma } from '@/prisma'

export async function addNotification(message: string, toId: number) {
  return await prisma.notification.create({
    data: {
      message,
      toId
    }
  });
}
