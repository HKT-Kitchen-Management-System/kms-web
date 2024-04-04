'use client'
import * as React from "react";
import { MealArtistConfirmedOrdersTable } from "@/components/organisms/mealArtistConfirmedOrdersTable";
import { Prisma } from "@prisma/client";
import { LoadingScreen } from "@/components/molecules/loadingScreen";

export interface MyOrdersViewProps {
  orders: Order[]
}

export type Order = Prisma.OrderGetPayload<{ include: { shifts: true, event: { include: { location: true } } } }>
export function MyOrdersView(props: MyOrdersViewProps) {
  const [isClient, setIsClient] = React.useState(false)
  React.useEffect(() => { setIsClient(true) }, [])
  if (!isClient) return <LoadingScreen />
  return (
    <div>
      <MealArtistConfirmedOrdersTable orders={props.orders} onRowClicked={() => { }} />
    </div>
  )
}
