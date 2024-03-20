"use server"
import { prisma } from '@/prisma'
import { MenuWithItems } from '@/types';

export async function addMenu(description: string, name: string, lowPrice: number, highPrice: number, price: number, requestId: number | null) {
  return await prisma.menu.create({
    data: {
      description,
      name,
      lowPrice,
      highPrice,
      price,
      requestId
    }
  });
}



export async function getById(id: number): Promise<MenuWithItems | null> {
  return await prisma.menu.findUnique({
    where: {
      id
    },
    include: {
      items: true
    }
  });
}

export async function updateMenu(newMenu: MenuWithItems) {
  return await prisma.menu.update({
    where: {
      id: newMenu.id
    },
    data: {
      description: newMenu.description,
      name: newMenu.name,
      lowPrice: newMenu.lowPrice,
      highPrice: newMenu.highPrice,
      price: newMenu.price,
      items: {
        set: newMenu.items
      }
    },
  });
}
