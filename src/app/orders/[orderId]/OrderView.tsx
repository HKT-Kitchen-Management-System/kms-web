'use client'
import { useRouter } from 'next/navigation'
import { Button } from "@/components/atoms/button";
import { Text } from "@/components/atoms/text";
import { Customer, Order, Event } from "@prisma/client";
import { useState, useEffect } from "react";
import { useStyles } from "./styles";

function getRelativeTimeString(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const seconds = Math.floor(Math.abs(diff) / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const weeks = Math.floor(days / 7);
  const months = Math.floor(days / 30); // Approximation
  const years = Math.floor(days / 365); // Approximation

  if (diff > 0) {
    if (years > 0) {
      return `${years} year${years === 1 ? '' : 's'} ago`;
    }
    if (months > 0) {
      return `${months} month${months === 1 ? '' : 's'} ago`;
    }
    if (weeks > 0) {
      return `${weeks} week${weeks === 1 ? '' : 's'} ago`;
    }
    if (days > 0) {
      return `${days} day${days === 1 ? '' : 's'} ago`;
    }
    if (hours > 0) {
      return `${hours} hour${hours === 1 ? '' : 's'} ago`;
    }
    if (minutes > 0) {
      return `${minutes} minute${minutes === 1 ? '' : 's'} ago`;
    }
    if (seconds > 0) {
      return `${seconds} second${seconds === 1 ? '' : 's'} ago`;
    }
    return "just now";
  } else {
    if (years > 0) {
      return `in ${years} year${years === 1 ? '' : 's'}`;
    }
    if (months > 0) {
      return `in ${months} month${months === 1 ? '' : 's'}`;
    }
    if (weeks > 0) {
      return `in ${weeks} week${weeks === 1 ? '' : 's'}`;
    }
    if (days > 0) {
      return `in ${days} day${days === 1 ? '' : 's'}`;
    }
    if (hours > 0) {
      return `in ${hours} hour${hours === 1 ? '' : 's'}`;
    }
    if (minutes > 0) {
      return `in ${minutes} minute${minutes === 1 ? '' : 's'}`;
    }
    if (seconds > 0) {
      return `in ${seconds} second${seconds === 1 ? '' : 's'}`;
    }
    return "just now";
  }
}

export interface OrderViewProps {
  order: Order
  customer: Customer
  event: Event
}
export function OrderView({ order, customer, event }: OrderViewProps) {
  const [dateString, setDateString] = useState<string>('')
  const $styles = useStyles()
  const router = useRouter()
  useEffect(() => {
    setDateString(`Due date: ${event.start.toLocaleDateString("en-au")}  -  ${getRelativeTimeString(event.start)}`)
  }, [event.start])
  if (!order || !customer || !event) return <div>Loading...</div>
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
