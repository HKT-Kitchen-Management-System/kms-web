"use client"
import { OrderListItemProps } from "@/components/molecules/orderListItem";
import { OrderList } from "@/components/organisms/orderList/OrderList";
import { useRouter } from 'next/navigation'


export interface OrderListViewProps {
  orders: Pick<OrderListItemProps, 'event' | 'customer' | 'order'>[];
}
export function OrderListView(props: OrderListViewProps) {
  const router = useRouter()

  return (
    <div className="w-full h-screen flex justify-center items-center">
      <div className="w-2/3 h-100 flex justify-center items-center">
        <OrderList orders={props.orders} onOrderClick={(order) => { router.push(`/orders/${order.id}`) }} />
      </div>
    </div>
  )
}
