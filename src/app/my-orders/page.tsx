
import { Prisma } from "@prisma/client";
import { Services } from "@/services";
import { MyOrdersView } from "./MyOrdersView";
import { HandlePageError } from "@/components/molecules/handlePageError";
import { handlePage } from "@/services/AuthService";
import { OrderWithMenuOptionsAndShifts } from "@/types";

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

  let orders = await Services.Order.getOrdersRaw({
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

  const ordersWithShifts: OrderWithMenuOptionsAndShifts[] = []
  for (const order of orders) {
    const orderWithShifts = await Services.Order.getById(order.id)
    if (orderWithShifts)
      ordersWithShifts.push(orderWithShifts)
  }


  if (user.type !== 'MEAL_ARTIST' || !userId) {
    return (
      <div>
        Unauthorized
      </div>
    )
  }

  orders = ordersWithShifts.filter(o => {
    const shift = o.shifts.find(s => s.mealArtistId === user.id)
    return shift && shift.request.status === 'APPROVED'
  })

  return (
    <div>
      <MyOrdersView orders={orders as Order[]} />
    </div>
  )
}
