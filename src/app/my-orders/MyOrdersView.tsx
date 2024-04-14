'use client'
import * as React from "react";
import { MealArtistConfirmedOrdersTable } from "@/components/organisms/mealArtistConfirmedOrdersTable";
import { Prisma } from "@prisma/client";
import { LoadingScreen } from "@/components/molecules/loadingScreen";
import { Services } from "@/services";
import { useRouter } from "next/navigation";
import {OrderProps} from "@/components/templates/order";

export interface MyOrdersViewProps {
  orders: Order[]
}

export type Order = Prisma.OrderGetPayload<{ include: { shifts: true, event: { include: { location: true } } } }>
export function MyOrdersView(props: MyOrdersViewProps) {
  const [isClient, setIsClient] = React.useState(false)
  const [orders, setOrders] = React.useState<Order[]>(props.orders)
  const router = useRouter()
  React.useEffect(() => { setIsClient(true) }, [])
  if (!isClient) return <LoadingScreen />
  return (
    <div className="p-8">
      <MealArtistConfirmedOrdersTable
        onWithdraw={(order) => handleWithdraw(order, setOrders)}
        orders={orders} onRowClicked={() => { }}
      />
    </div>
  )
}

function handleWithdraw(order: Order, setOrders: React.Dispatch<React.SetStateAction<Order[]>>) {
  (async () => {
    await Services.Shift.withdrawCurrentUserFromOrder(order.id).catch(console.error)
    setOrders((orders) => orders.filter((o) => o.id !== order.id))
  })()
}
