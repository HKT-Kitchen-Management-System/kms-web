'use client'
import * as React from "react";
import { MealArtistConfirmedOrdersTable } from "@/components/organisms/mealArtistConfirmedOrdersTable";
import { Prisma } from "@prisma/client";

export interface MyOrdersViewProps {
  orders: Order[]
}

export type Order = Prisma.OrderGetPayload<{ include: { shifts: true, event: { include: { location: true } } } }>
export function MyOrdersView(props: MyOrdersViewProps) {
  const [isClient, setIsClient] = React.useState(false)
  React.useEffect(() => { setIsClient(true) }, [])
  return (
    <div>
      <MealArtistConfirmedOrdersTable orders={props.orders} onRowClicked={() => { }} />
    </div>
  )
}
