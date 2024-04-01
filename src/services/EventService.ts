"use server"
import { prisma } from '@/prisma'
import { Prisma } from '@prisma/client';

export async function addEvent(params: Prisma.EventCreateInput) {
  return await prisma.event.create({
    data: { ...params }
  });
}

export async function updateEvent(id: number, params: Prisma.EventUpdateInput) {
  console.log("Update Event", id, params)
  return await prisma.event.update({
    where: { id },
    data: { ...params }
  });
}

export async function getById(id: number) {
  return await prisma.event.findUnique({
    where: { id }
  });
}


