"use client"
import React, { useEffect } from 'react'
import { OrderWithMenuOptionsAndShifts } from "@/types"
import { EventFulfillment, EventParams } from '@/components/templates/eventFulfillment'
import { Services } from '@/services'
import { sendAvailabilityQueries } from '@/utils/order'

export interface EventViewProps {
  order: OrderWithMenuOptionsAndShifts
}

export function EventsView(props: EventViewProps) {
  const [isClient, setIsClient] = React.useState(false)
  const [order, setOrder] = React.useState<OrderWithMenuOptionsAndShifts>(props.order)
  const [event, setEvent] = React.useState<OrderWithMenuOptionsAndShifts['event']>(props.order.event ?? null)

  useEffect(() => {
    setIsClient(true)
  }, [])

  function handleSave(params: EventParams) {
    (async () => {
      if (!event) return
      await Services.Event.updateEvent(event.id, {
        start: params.start,
        end: params.end,
        notes: params.notes,
        type: 'ORDER',
      })
      // only resend availability queries if the event start or end time has changed
      const newOrder = await Services.Order.getById(props.order.id)
      if (!newOrder) return
      if (params.start.getTime() !== event.start.getTime() || params.end.getTime() !== event.end?.getTime()) {
        await sendAvailabilityQueries(newOrder)
      }
      setOrder(newOrder)
      setEvent(newOrder.event)
    })()
  }

  function handleCreateEvent(params: EventParams) {
    (async () => {
      const event = await Services.Event.addEvent({
        start: params.start,
        end: params.end,
        notes: params.notes,
        type: 'ORDER',
        order: {
          connect: {
            id: props.order.id
          }
        }
      })
      setEvent(event)
    })()
  }

  if (!isClient) {
    return null
  }

  return (
    <div className='w-full h-full p-4'>
      <EventFulfillment handleSave={handleSave} handleCreateEvent={handleCreateEvent} order={order} />
    </div>
  )
}
