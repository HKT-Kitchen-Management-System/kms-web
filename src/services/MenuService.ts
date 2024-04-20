"use server"
import { generateKeyBetween } from 'fractional-indexing';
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
export async function deleteMenu(menuId: number) {
  return await prisma.menu.delete({
    where: { id: menuId }
  });
}



export async function getById(id: number): Promise<MenuWithItems | null> {
  return await prisma.menu.findUnique({
    where: {
      id
    },
    include: {
      items: {
        include: {
          mealArtists: true
        },
      },
      MealPosition: true
    }
  });
}
export async function getByManyById(ids: number[]): Promise<MenuWithItems[] | null> {
  return await prisma.menu.findMany({
    where: {
      id: {
        in: ids
      }
    },
    include: {
      items: {
        include: {
          mealArtists: true
        },
      },
      MealPosition: true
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
        set: newMenu.items.map(item => ({ id: item.id }))
      }
    },
  });
}

export async function getPossibleMenus(availableMealArtistsIds: number[]) {
  return await prisma.menu.findMany({
    where: {
      items: {
        some: {
          mealArtists: {
            some: {
              id: {
                in: availableMealArtistsIds
              }
            }
          }
        }
      }
    },
    include: {
      items: {
        include: {
          MealPosition: true,
          mealArtists: true
        }
      },
      request: true,
    },
  })
}

function isNull(val: any) {
  return val === null
}

export async function moveMealPosition(menuId: number, mealId: number, betweenMeals: (number | null)[]) {
  // Get the menu positions
  const menu = await prisma.menu.findUnique({ where: { id: menuId }, include: { MealPosition: true } })
  if (!menu) {
    throw new Error('Menu not found')
  }
  const { MealPosition } = menu
  const mealPosA = MealPosition.find(mp => mp.mealId === betweenMeals[0])
  const mealPosB = MealPosition.find(mp => mp.mealId === betweenMeals[1])
  let a = isNull(betweenMeals[0]) ? null : mealPosA ? mealPosA.position : null
  let b = isNull(betweenMeals[1]) ? null : mealPosB ? mealPosB.position : null

  if (a != null && b != null && a >= b) {
    const c = b
    b = a
    a = c
  }
  const newPosition = generateKeyBetween(a, b)

  const mp = menu.MealPosition.find(mp => mp.mealId === mealId)
  if (!mp) {
    await prisma.mealPosition.create({
      data: {
        position: newPosition,
        menu: {
          connect: {
            id: menuId
          }
        },
        meal: {
          connect: {
            id: mealId
          }
        }
      }
    })
  }
  else {
    await prisma.mealPosition.update({
      where: {
        id: mp.id
      },
      data: {
        position: newPosition
      }
    })
  }

}
