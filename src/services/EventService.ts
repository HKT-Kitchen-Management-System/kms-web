"use server"
import { prisma } from '@/prisma'

export async function addEvent(params: any) {
  return await prisma.event.create({
    data: { ...params }
  });
}

export async function getById(id: number) {
  return await prisma.event.findUnique({
    where: { id }
  });
}
