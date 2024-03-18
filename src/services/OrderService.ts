"use server"
import type * as Types from '@/types'
import { prisma } from '@/prisma'

export async function addOrder(params: Types.OrderCreateInputObject) {
  return await prisma.order.create({
    data: { ...params }
  });
}

export async function getOrders() {
  return await prisma.order.findMany({
    include: {
      event: true,
    }
  });
}

export async function getById(id: number) {
  return await prisma.order.findUnique({
    where: { id },
    include: {
      event: true,
      menuOptions: {
        include: {
          items: true,
          request: true
        }
      },
      shifts: {
        include: {
          request: true,
          mealArtist: {
            include: {
              meals: true
            }
          },
        }
      },

    }
  });
}
