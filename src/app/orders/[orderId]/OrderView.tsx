'use client'
import { Customer, Event } from "@prisma/client";
import { useState, useEffect } from "react";
import { DateUtils } from '@/utils';
import { Order } from '@/components/templates/order';
import { OrderWithMenuOptionsAndShifts } from '@/types';
import { useOrder } from './useOrder';
import { LoadingScreen } from "@/components/molecules/loadingScreen";

export interface OrderViewProps {
  order: OrderWithMenuOptionsAndShifts
  customer: Customer
  event: Event
}

export function OrderView({ order, customer, event }: OrderViewProps) {
  const [dateString, setDateString] = useState<string>('')
  const ord = useOrder(order)

  useEffect(() => {
    setDateString(`Due date: ${event.start.toLocaleDateString("en-au")}  -  ${DateUtils.getRelativeTimeString(event.start)}`)
  }, [event.start])

  if (!order || !customer || !event) return <LoadingScreen />

  return (
    <div className='w-full h-full p-4'>
      <Order {...ord} />
    </div>
  )
}
