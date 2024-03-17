"use server"
import { PrismaClient } from '@prisma/client';
import type * as Types from '@/types'
import { prisma } from '@/prisma'

export async function addEvent(params: Types.EventCreateInputObject) {
  return await prisma.event.create({
    data: { ...params }
  });
}

export async function getById(id: number) {
  return await prisma.event.findUnique({
    where: { id }
  });
}
