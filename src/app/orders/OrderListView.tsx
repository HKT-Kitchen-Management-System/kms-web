"use client"
import { OrderListItemProps } from "@/components/molecules/orderListItem";
import { OrderList } from "@/components/organisms/orderList/OrderList";

export interface OrderListViewProps {
  orders: Pick<OrderListItemProps, 'event' | 'customer' | 'order'>[];
}
export function OrderListView(props: OrderListViewProps) {
  return (
    <div className="w-full h-screen flex justify-center items-center">
      <div className="w-2/3 h-100 flex justify-center items-center">
        <OrderList orders={props.orders} onOrderClick={(order) => { alert(`Order ${order.id} clicked`) }} />
      </div>
    </div>
  )
}
