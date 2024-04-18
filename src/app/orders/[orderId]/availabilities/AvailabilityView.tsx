"use client"
import React, { useEffect } from 'react'
import { OrderWithMenuOptionsAndShifts } from "@/types"
import { MealArtistAvailabilityTable } from '@/components/organisms/mealArtistAvailabilityTable'
import { Prisma } from '@prisma/client'
import { Services } from '@/services'
import { onSetMealArtistAvailable } from '@/utils/order'

type Shift = Prisma.ShiftGetPayload<{ include: { mealArtist: true, request: true, event: true } }>
export interface AvailabilityViewProps {
  order: OrderWithMenuOptionsAndShifts
}
export function AvailabilityView(props: AvailabilityViewProps) {
  const [isClient, setIsClient] = React.useState(false)
  const [order, setOrder] = React.useState<OrderWithMenuOptionsAndShifts>(props.order)

  useEffect(() => {
    (async () => {
      if (!isClient) {
        return
      }
      setOrder(props.order)
      const latestOrder = await Services.Order.getById(props.order.id)
      if (!latestOrder) {
        console.error('Order not found')
        return
      }
      setOrder(latestOrder)
    })()
  }, [props.order, isClient])

  useEffect(() => {
    setIsClient(true)
  }, [])

  function handleShiftClick(row: Shift) { }
  function handleAvailabilityChange(row: Shift, status: Shift['request']['status']) {
    (async () => {
      await Services.Request.updateRequestStatus(row.request.id, status)
      if (status === 'APPROVED') {
        await onSetMealArtistAvailable(row.id, row.orderId)
      }
    })()
  }

  if (!isClient) {
    return null
  }

  return (
    <div className='w-full h-full p-4'>
      <MealArtistAvailabilityTable viewer='admin' handleAvailabilityChange={handleAvailabilityChange} orderId={`${props.order.id}`} shifts={order.shifts} onRowClicked={handleShiftClick} />
    </div>
  )
}
