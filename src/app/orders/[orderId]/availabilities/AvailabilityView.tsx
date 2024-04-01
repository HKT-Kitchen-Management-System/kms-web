"use client"
import React from 'react'
import { OrderWithMenuOptionsAndShifts } from "@/types"
import { MealArtistAvailabilityTable } from '@/components/organisms/mealArtistAvailabilityTable'
import { Prisma } from '@prisma/client'

type Shift = Prisma.ShiftGetPayload<{ include: { mealArtist: true, request: true } }>
export interface AvailabilityViewProps {
  order: OrderWithMenuOptionsAndShifts
}
export function AvailabilityView(props: AvailabilityViewProps) {

  function handleShiftClick(row: Shift) { }

  return (
    <div className='w-full h-full'>
      <MealArtistAvailabilityTable orderId={`${props.order.id}`} shifts={props.order.shifts} onRowClicked={handleShiftClick} />
    </div>
  )
}

