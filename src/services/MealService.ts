"use server"
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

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
