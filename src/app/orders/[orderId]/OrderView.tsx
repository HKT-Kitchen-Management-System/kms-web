'use client'
import { useRouter } from 'next/navigation'
import { Customer, Event } from "@prisma/client";
import { useState, useEffect } from "react";
import { DateUtils } from '@/utils';
import { Order } from '@/components/templates/order';
import { OrderWithMenuOptionsAndShifts } from '@/types';

export interface OrderViewProps {
  order: OrderWithMenuOptionsAndShifts
  customer: Customer
  event: Event
}

export function OrderView({ order, customer, event }: OrderViewProps) {
  const [dateString, setDateString] = useState<string>('')
  const router = useRouter()
  useEffect(() => {
    setDateString(`Due date: ${event.start.toLocaleDateString("en-au")}  -  ${DateUtils.getRelativeTimeString(event.start)}`)
  }, [event.start])
  if (!order || !customer || !event) return <div>Loading...</div>

  return (
    <div className='w-full h-full p-4'>
      <Order onOpenMenuOptions={() => { router.push(`/orders/${order.id}/menus`) }} order={order} />
    </div>
  )
}
