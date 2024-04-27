'use client'
import { Prisma } from "@prisma/client";
import { Services } from "@/services";
import { HandlePageError } from "@/components/molecules/handlePageError";
import { handlePage } from "@/services/AuthService";
import { QuotePreview } from "@/components/molecules/quotePreview";

export type Order = Prisma.OrderGetPayload<{ include: { shifts: true, event: true } }>
export default async function Page({ params }: { params: { orderId: string } }) {
  const { authorized, authenticated, user } = await handlePage('orders')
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

  if (!order.event) return null


  return (
    <div className="h-full w-full bg-background">
      <QuotePreview
        order={order}
        event={order.event}
        customer={order.customer}
        menus={order.selectedMenus}
      />
    </div>
  )
}
