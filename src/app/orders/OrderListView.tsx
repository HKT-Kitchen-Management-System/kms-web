"use client"
import { Order } from "@prisma/client";
import { useEffect } from "react";

export interface OrderListViewProps {
  orders: Order[];
}
export function OrderListView(props: OrderListViewProps) {
  useEffect(() => {
    console.log('props', props)
  }, [])
  return (
    <div>
    </div>
  )
}
