'use client'
import { MealArtistAvailabilityTable } from "@/components/organisms/mealArtistAvailabilityTable"
import React from "react"
import { Prisma } from "@prisma/client"

type Shift = Prisma.ShiftGetPayload<{ include: { mealArtist: true, request: true, event: true } }>
export interface AvailabilityViewProps {
  shifts: Shift[]
}
export function AvailabilityView(props: AvailabilityViewProps) {
  const [isClient, setIsClient] = React.useState(false)
  React.useEffect(() => {
    setIsClient(true)
  }, [])
  if (!isClient) {
    return null
  }
  return (
    <div>
      <MealArtistAvailabilityTable title="Your Availability" disableSearch viewer="mealArtist" orderId="" shifts={props.shifts} onRowClicked={() => { }} handleAvailabilityChange={() => { }} />
    </div>
  )
}
