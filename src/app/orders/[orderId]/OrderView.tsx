'use client'
import * as React from 'react';
import { Customer, Event } from "@prisma/client";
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
  const [isClient, setIsClient] = React.useState(false)
  const ord = useOrder(order)
  React.useEffect(() => { setIsClient(true) }, [])


  if (!order || !customer || !event) return <LoadingScreen />
  if (!isClient) return null

  return (
    <div className='w-full h-full p-4'>
      <Order {...ord} />
    </div>
  )
}
