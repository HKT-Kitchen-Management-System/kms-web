
import React from "react";
import { Services } from "@/services";
import { AvailabilityView } from "./AvailabilityView";
import { HandlePageError } from "@/components/molecules/handlePageError";
import { handlePage } from "@/services/AuthService";
import { OrderWithMenuOptionsAndShifts } from "@/types";

export default async function Page() {
  const { authorized, authenticated, user } = await handlePage('myAvailability')
  if (!authorized || !authenticated) {
    return <HandlePageError handlePageError={{ authorized, authenticated, user }} />
  }

  if (!user) {
    return null
  }

  const shifts = await Services.Shift.getShiftsByMealArtistId(`${user.clerkId}`)

  const orders: OrderWithMenuOptionsAndShifts[] = []

  for (const shift of shifts) {
    const order = await Services.Order.getById(shift.orderId)
    if (!order) {
      continue
    }
    orders.push(order)
  }

  return (
    <div>
      <AvailabilityView orders={orders} shifts={shifts} />
    </div>
  )
}
