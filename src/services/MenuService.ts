"use server"
import { PrismaClient } from '@prisma/client';
import { prisma } from '@/prisma'

export async function addMenu(description: string, name: string, lowPrice: number, highPrice: number, price: number, requestId: number | null) {
  return await prisma.menu.create({
    data: {
      description,
      name,
      lowPrice,
      highPrice,
      price,
      requestId
    }
  });
}



export async function getById(id: number) {
  return await prisma.menu.findUnique({
    where: {
      id
    },
    include: {
      items: true
    }
  });
}
