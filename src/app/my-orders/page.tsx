
import React from "react";
import { auth } from "@clerk/nextjs";
import { Prisma, User } from "@prisma/client";
import ApplicationError from "@/error";
import { Services } from "@/services";
import { MyOrdersView } from "./MyOrdersView";

export type Order = Prisma.OrderGetPayload<{ include: { shifts: true, event: { include: { location: true } } } }>
export default async function Page() {
  const { userId } = auth()
  let user: User | null = null
  if (userId) {
    try {
      user = await Services.User.getOrCreateOrUpdateUser()
    } catch (error) {
      const e = new ApplicationError({ name: 'AUTHENTICATION_ERROR', errorMessage: 'Authentication error occurred, could not load user', cause: error })
      console.error("application error", e);
    }
  }

  if (!user) {
    return (
      <div>
        Something went wrong
      </div>
    )
  }

  const orders = await Services.Order.getOrdersRaw({
    where: {
      selectedMenus: {
        some: {
          items: {
            some: {
              mealArtists: {
                some: {
                  clerkId: userId
                }
              }
            }
          }
        }
      }
    },
    include: {
      event: {
        include: {
          location: true
        }
      },
      shifts: true,
    }
  })

  if (!orders) {
    return (
      <div>
        No orders found
      </div>
    )
  }


  if (user.type !== 'MEAL_ARTIST' || !userId) {
    return (
      <div>
        Unauthorized
      </div>
    )
  }

  return (
    <div>
      <MyOrdersView orders={orders as Order[]} />
    </div>
  )
}
