
import { Prisma } from "@prisma/client";
import { Services } from "@/services";
import { OrderMenuPreview } from "./OrderMenuPreview";
import { HandlePageError } from "@/components/molecules/handlePageError";
import { handlePage } from "@/services/AuthService";

export type Order = Prisma.OrderGetPayload<{ include: { shifts: true, event: { include: { location: true } } } }>
export default async function Page({ params }: { params: { orderId: string } }) {
  const { authorized, authenticated, user } = await handlePage('myOrders')
  const orderId: number = parseInt(params.orderId)
  if (!orderId) {
    return (
      <div>
        Something went wrong
      </div>
    )
  }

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

  const order = await Services.Order.getById(orderId)
  if (!order) {
    return (
      <div>
        No order found
      </div>
    )
  }

  const menus = await Services.Menu.getByManyById(order.selectedMenus.map(m => m.id))

  if (!menus) {
    return (
      <div>
        No menus found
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
      <OrderMenuPreview order={order} menus={menus} />
    </div>
  )
}
