'use client'
import { useRouter } from 'next/navigation'
import { Button } from "@/components/atoms/button";
import { Text } from "@/components/atoms/text";
import { Customer, Event } from "@prisma/client";
import { useState, useEffect } from "react";
import { useStyles } from "./styles";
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
  const $styles = useStyles()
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

  return (
    <div style={$styles.root}>
      <div style={$styles.content}>
        <div>
          <Text text={`Order: #${order.id}`} variant='h3' />
          <Text text={`${customer.name}`} variant='subtitle1' />
          <Text text={`Qty: ${order.numberOfPeople}`} variant='subtitle1' />
          <Text text={dateString} variant='subtitle1' />
        </div>
        <div>
          <div>
            <Text text='Status:' variant='overline' />
            <div>
              <Text text={order.status} variant='overline' />
            </div>
          </div>
          <Button text='See menu options' onClick={() => { router.push(`/orders/${order.id}/menus`) }} />
          <div>
            <Text text='Dietary requirements' variant='overline' />
            <div>
              <Text text={order.dietaryRequirements} variant='overline' />
            </div>
          </div>
          <div>
            <Text text='Message from client:' variant='overline' />
            <div>
              <Text text={order.message} variant='overline' />
            </div>
          </div>
          <div>
            <Button text='Accept' onClick={() => { }} />
            <Button text='Reject' onClick={() => { }} />
          </div>
        </div>
      </div>
    </div>
  )

}
