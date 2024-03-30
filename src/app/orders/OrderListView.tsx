"use client"
import { OrderTable } from "@/components/organisms/orderTable";
import { OrderWithMenuOptionsAndShifts } from "@/types";
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect, useState } from "react";


export interface OrderListViewProps {
  orders: OrderWithMenuOptionsAndShifts[];
}
export function OrderListView(props: OrderListViewProps) {
  const router = useRouter()
  const query = useSearchParams()
  const [isClient, setIsClient] = useState(false)
  useEffect(() => {
    setIsClient(true)
  }, [])
  console.log(query.get('filter'))

  if (!isClient) {
    return null
  }
  return (
    <div className="p-4">
      <OrderTable
        orders={props.orders}
        onRowClicked={(row) => { router.push(`/orders/${row.id}`) }}
        type={query.get('filter') == 'new' ? "New" : query.get('filter') == 'active' ? "Active" : query.get('filter') == 'completed' ? "Past" : 'All'}
      />
    </div>
  )
}
