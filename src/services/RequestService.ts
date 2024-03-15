"use server"
import { PrismaClient } from '@prisma/client';
import type * as Types from '@/types'
const prisma = new PrismaClient();

export async function addRequest(params: Types.RequestCreateOneInput['data']) {
  return await prisma.request.create({
    data: { ...params }
  });
}
