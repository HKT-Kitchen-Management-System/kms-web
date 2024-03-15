"use server"
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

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
