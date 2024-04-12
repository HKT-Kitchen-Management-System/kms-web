'use client'
import * as React from "react";
import { MealArtistConfirmedOrdersTable } from "@/components/organisms/mealArtistConfirmedOrdersTable";
import { Prisma } from "@prisma/client";
import { LoadingScreen } from "@/components/molecules/loadingScreen";
import { Services } from "@/services";

export interface MyOrdersViewProps {
  orders: Order[]
}

export type Order = Prisma.OrderGetPayload<{ include: { shifts: true, event: { include: { location: true } } } }>
export function MyOrdersView(props: MyOrdersViewProps) {
  const [isClient, setIsClient] = React.useState(false)
  React.useEffect(() => { setIsClient(true) }, [])
  if (!isClient) return <LoadingScreen />
  return (
    <div className="p-8">
      <MealArtistConfirmedOrdersTable onWithdraw={handleWithdraw} orders={props.orders} onRowClicked={() => { }} />
    </div>
  )
}

function handleWithdraw(order: Order) {
  (async () => {
    console.log('withdrawing')
    await Services.Shift.withdrawCurrentUserFromOrder(order.id).catch(console.error)
  })()
}
