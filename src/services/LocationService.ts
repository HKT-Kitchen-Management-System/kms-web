"use server"
import { PrismaClient } from '@prisma/client';
import type * as Types from '@/types'
const prisma = new PrismaClient();

export async function addLocation(description: string, city: string, postCode: number, state: Types.State, street: string, lat: number, lng: number) {
  return await prisma.location.create({
    data: {
      description,
      city,
      postCode,
      state,
      street,
      lat,
      lng
    }
  });
}
