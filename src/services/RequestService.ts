"use server"
import type * as Types from '@/types'
import { prisma } from '@/prisma'

export async function addRequest(params: Types.RequestCreateOneInput['data']) {
  return await prisma.request.create({
    data: { ...params }
  });
}
