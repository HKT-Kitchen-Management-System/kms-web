"use server"
import { PrismaClient } from '@prisma/client';
import type * as Types from '@/types'
const prisma = new PrismaClient();

export async function addUser(firstName: string, lastName: string, email: string, internationalPhone: string, role: Types.Role, type: Types.UserType) {
  return await prisma.user.create({
    data: {
      firstName,
      lastName,
      email,
      internationalPhone,
      role,
      type
    }
  });
}
