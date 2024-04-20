"use server"
import { SubmitMenuParams } from '@/components/organisms/createMenuModal/CreateMenuModal';
import ActionRequiredEmail from '@/components/templates/ActionRequiredEmail';
import { prisma } from '@/prisma';
import type * as Types from '@/types';
import { OrderStatus, SubStatus } from '@prisma/client';
import { Menu, Prisma } from '@prisma/client';
import { generateKeyBetween } from 'fractional-indexing';
import { Services } from '.';

export async function addOrder(params: Prisma.OrderCreateInput) {
  return await prisma.order.create({
    data: { ...params }
  });
}

export async function updateOrder(orderId: number, params: Prisma.OrderUpdateInput) {
  return await prisma.order.update({
    where: { id: orderId },
    data: { ...params }
  });
}

export async function getOrders() {
  return await prisma.order.findMany({
    include: {
      event: true,
      MenuOptionPositions: true,
      selectedMenus: {
        include: {
          items: {
            include: {
              mealArtists: true,
              MealPosition: true
            }
          },
          request: true
        }
      },
      customer: true,
      menuOptions: {
        include: {
          items: {
            include: {
              mealArtists: true,
              MealPosition: true
            }
          },
          request: true
        }
      },
      shifts: {
        include: {
          request: true,
          event: true,
          mealArtist: {
            include: {
              meals: {
                include: {
                  mealArtists: true
                }
              },
            }
          },
        }
      },

    }
  });
}
export async function addProposedMenuOptionToOrder(menu: Menu, orderId: number) {
  return await prisma.menu.update({
    where: {
      id: menu.id
    },
    data: {
      ordersProposedIn: {
        connect: [{ id: orderId }]
      },
    },
  });
}
export async function removeProposedMenuFromOrder(menu: Menu, orderId: number) {
  return await prisma.menu.update({
    where: { id: menu.id },
    data: {
      ordersProposedIn: {
        disconnect: [{ id: orderId }]
      }
    }
  });
}
export async function removeMenuFromOrder(menuId: number, orderId: number) {
  return await prisma.order.update({
    where: { id: orderId },
    data: {
      selectedMenus: {
        disconnect: [{ id: menuId }]
      }
    }
  });
}
export async function addSelectedMenuOptionToOrder(selectedMenuId: number, orderId: number) {
  return await prisma.order.update({
    where: { id: orderId },
    data: {
      selectedMenus: {
        connect: [{ id: selectedMenuId }]
      }
    }
  });
}

export async function getOrdersRaw(params: Prisma.OrderFindManyArgs) {
  return await prisma.order.findMany(params);
}

export async function getById(id: number): Promise<Types.OrderWithMenuOptionsAndShifts | null> {
  return await prisma.order.findUnique({
    where: { id },
    include: {
      event: true,
      MenuOptionPositions: true,
      selectedMenus: {
        include: {
          items: {
            include: {
              mealArtists: true,
              MealPosition: true
            }
          },
          request: true
        }
      },
      customer: true,
      menuOptions: {
        include: {
          items: {
            include: {
              mealArtists: true,
              MealPosition: true
            }
          },
          request: true
        }
      },
      shifts: {
        include: {
          request: true,
          event: true,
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

export async function addNewMenuToOrder(params: SubmitMenuParams, orderId: number) {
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

export async function updateOrderMenuOptions(selectedMenuIds: number[], orderId: number) {
  const currentOrder = await getById(orderId);

  // remove menu options that are not in the selectedMenuIds
  await prisma.order.update({
    where: { id: orderId },
    data: {
      menuOptions: {
        disconnect: currentOrder?.menuOptions.filter((menuOption) => !selectedMenuIds.includes(menuOption.id)).map((menuOption) => ({ id: menuOption.id }))
      }
    }
  });

  // add new menu options
  return await prisma.order.update({
    where: { id: orderId },
    data: {
      menuOptions: {
        connect: selectedMenuIds.map((id) => ({ id }))
      }
    }
  });
}

function isNull(val: any) {
  return val === null
}

export async function moveMenuPosition(orderId: number, menuId: number, betweenMenus: (number | null)[]) {
  // Get the menu positions
  const order = await prisma.order.findUnique({ where: { id: orderId }, include: { MenuOptionPositions: true } })
  if (!order) {
    throw new Error('Menu not found')
  }
  const { MenuOptionPositions } = order
  const menuPosA = MenuOptionPositions.find(mp => mp.menuId === betweenMenus[0])
  const menuPosB = MenuOptionPositions.find(mp => mp.menuId === betweenMenus[1])
  let a = isNull(betweenMenus[0]) ? null : menuPosA ? menuPosA.position : null
  let b = isNull(betweenMenus[1]) ? null : menuPosB ? menuPosB.position : null

  if (a != null && b != null && a >= b) {
    const c = b
    b = a
    a = c
  }
  let newPosition: string | null = null
  newPosition = generateKeyBetween(a, b)

  const positionExists = MenuOptionPositions.find(mp => mp.position === newPosition)

  const mp = order.MenuOptionPositions.find(mp => mp.menuId === menuId)
  if (!mp) {
    await prisma.menuOptionPosition.create({
      data: {
        position: newPosition,
        order: {
          connect: {
            id: orderId
          }
        },
        menu: {
          connect: {
            id: menuId
          }
        }
      }
    })
  }
  else {
    await prisma.menuOptionPosition.update({
      where: {
        id: mp.id
      },
      data: {
        position: newPosition
      }
    })
  }

}

export async function updateOrderState(orderId: number, state: Prisma.OrderGetPayload<{}>['status']) {
  if (
    (state === OrderStatus.WAITING &&
      ![SubStatus.AWAITING_MEALS, SubStatus.AWAITING_MEAL_ARTISTS]) || (
      state === OrderStatus.READY &&
      ![SubStatus.AWAITING_CUSTOMER, SubStatus.AWAITING_HKT]) || (
      state === OrderStatus.IN_PROGRESS &&
      ![SubStatus.DELIVERY_CONFIRMED, SubStatus.DELIVERY_UNCONFIRMED])
  ) {
    throw new Error('Invalid combination of status and substatus.');
  }

  return await prisma.order.update({
    where: { id: orderId },
    data: {
      status: state
    }
  });
}

export async function getOrdersByStatus(statuses: Prisma.OrderGetPayload<{}>['status'][]) {
  return await prisma.order.findMany({
    where: {
      status: {
        in: statuses
      }
    },
    include: {
      event: true,
      MenuOptionPositions: true,
      selectedMenus: {
        include: {
          items: {
            include: {
              mealArtists: true,
              MealPosition: true
            }
          },
          request: true
        }
      },
      customer: true,
      menuOptions: {
        include: {
          items: {
            include: {
              mealArtists: true,
              MealPosition: true
            }
          },
          request: true
        }
      },
      shifts: {
        include: {
          request: true,
          event: true,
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

export async function checkMealArtistAvailabilityResponses() {
  const orders = await getOrdersByStatus(['WAITING'])
  if (!orders) {
    return
  }
  for (const order of orders) {
    let lastCheckEpoch_ms = order.lastCheckedEpoch_ms
    if (!lastCheckEpoch_ms) {
      lastCheckEpoch_ms = 0
    }
    const dt = Date.now() - lastCheckEpoch_ms
    const twoDays_ms = 2 * 24 * 60 * 60 * 1000
    const lessThanTwoDays = dt < twoDays_ms
    if (lessThanTwoDays) {
      continue
    }
    lastCheckEpoch_ms = Date.now()
    const availableMealArtists = order.shifts.filter(shift => shift.request.status === 'APPROVED').map(shift => shift.mealArtist)
    const numAvailableMealArtists = availableMealArtists.length
    const notEnoughMealArtists = numAvailableMealArtists < order.minMealArtistsRequired
    if (notEnoughMealArtists) {
      const coordinators = await Services.User.getCoordinators()
      for (const coordinator of coordinators) {
        if (!coordinator.email) continue
        const subject = 'Action Required: Not enough meal artists available'
        await Services.Email.send(ActionRequiredEmail({ order, name: coordinator.firstName }), subject, coordinator.email, 'HKT Kitchen Management System')
      }
    }
  }
}

export async function onSetMealArtistAvailable(orderId: number) {
  console.log('onSetMealArtistAvailable', orderId)
  const order = await Services.Order.getById(orderId)
  if (!order) {
    console.error('Order not found')
    return
  }
  const availableMealArtists = order.shifts.filter(shift => shift.request?.status === 'APPROVED').map(shift => shift.mealArtist)
  const numAvailableMealArtists = availableMealArtists.length
  const enoughMealArtists = numAvailableMealArtists >= order.minMealArtistsRequired
  if (enoughMealArtists) {
    await updateOrderState(orderId, 'READY')
  } else {
    await updateOrderState(orderId, 'WAITING')
  }
}

export async function updateCookEvent(orderId: number, location: string, startTime: Date, endTime: Date) {
  return await prisma.order.update({
    where: { id: orderId },
    data: {
      cookLocation: location,
      cookStartTime: startTime,
      cookEndTime: endTime
    }
  });
}

export async function clearSelectedMenus(orderId: number) {
  return await prisma.order.update({
    where: { id: orderId },
    data: {
      selectedMenus: {
        set: []
      }
    }
  });
}
