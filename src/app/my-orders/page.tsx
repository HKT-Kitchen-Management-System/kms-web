
import { Prisma } from "@prisma/client";
import { Services } from "@/services";
import { MyOrdersView } from "./MyOrdersView";
import { HandlePageError } from "@/components/molecules/handlePageError";
import { handlePage } from "@/services/AuthService";

export type Order = Prisma.OrderGetPayload<{ include: { shifts: true, event: { include: { location: true } } } }>
export default async function Page() {
  const { authorized, authenticated, user } = await handlePage('myOrders')
  if (!authorized || !authenticated) {
    return <HandlePageError handlePageError={{ authorized, authenticated, user }} />
  }
  if (!user) {
    return (
      <div>
        No user found
      </div>
    )
  }
  const userId = user?.clerkId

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
