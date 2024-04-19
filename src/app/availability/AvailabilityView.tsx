'use client'
import { MealArtistAvailabilityTable } from "@/components/organisms/mealArtistAvailabilityTable"
import React from "react"
import { Prisma } from "@prisma/client"
import { Services } from "@/services"
import { OrderWithMenuOptionsAndShifts } from "@/types"

type Shift = Prisma.ShiftGetPayload<{ include: { mealArtist: true, request: true, event: true } }>
export interface AvailabilityViewProps {
  shifts: Shift[]
  orders: OrderWithMenuOptionsAndShifts[]
}
export function AvailabilityView(props: AvailabilityViewProps) {
  const [isClient, setIsClient] = React.useState(false)
  React.useEffect(() => {
    setIsClient(true)
  }, [])
  if (!isClient) {
    return null
  }

  function handleAvailabilityChange(shift: Shift, status: Shift['request']['status']) {
    (async () => {
      await Services.Request.updateRequestStatus(shift.requestId, status, shift.orderId)
    })()
  }

  function onRowClicked(row: Shift) {
  }

  return (
    <div className="p-8">
      <MealArtistAvailabilityTable orders={props.orders} title="Your Availability" disableSearch viewer="mealArtist" shifts={props.shifts} onRowClicked={onRowClicked} handleAvailabilityChange={handleAvailabilityChange} />
    </div>
  )
}
