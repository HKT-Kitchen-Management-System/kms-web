"use server"
import { PrismaClient } from '@prisma/client';
import { prisma } from '@/prisma'

export async function addMeal(description: string, name: string, quantity: number, picture: string) {
  return await prisma.meal.create({
    data: {
      description,
      name,
      quantity,
      picture
    }
  });
}
