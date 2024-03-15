"use server"
import { PrismaClient } from '@prisma/client';
import type * as Types from '@/types'
const prisma = new PrismaClient();

export async function addRequest(status: Types.Status, type: Types.RequestType) {
  return await prisma.request.create({
    data: {
      status,
      type
    }
  });
}
