"use server"
import { SubmitMenuParams } from '@/components/organisms/createMenuModal/CreateMenuModal';
import { prisma } from '@/prisma';
import type * as Types from '@/types';
import { Prisma } from '@prisma/client';

type test = Prisma.OrderCreateInput
export async function addOrder(params: Prisma.OrderCreateInput) {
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

export async function getById(id: number): Promise<Types.OrderWithMenuOptionsAndShifts | null> {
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

export async function addMenuToOrder(params: SubmitMenuParams, orderId: number) {
  return await prisma.menu.create({
    data: {
      name: params.name,
      ordersProposedIn: {
        connect: [{ id: orderId }]
      },
      description: params.description,
      price: 0,
      lowPrice: 0,
      highPrice: 0,
      items: {
        connect: params.mealIds.map((id) => ({ id }))
      }
    }
  });
}
