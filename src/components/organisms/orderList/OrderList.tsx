'use client'
import { OrderListItem, OrderListItemProps } from "@/components/molecules/orderListItem";
import { Order } from "@prisma/client";
import { useStyles } from "./styles";

export interface OrderListProps {
  orders: Pick<OrderListItemProps, 'order' | 'event' | 'customer'>[];
  onOrderClick: (order: Order) => void;
}
export function OrderList(props: OrderListProps) {
  const $styles = useStyles()

  return (
    <div style={$styles.listContainer}>
      {
        props.orders.map((order) => (
          <OrderListItem onClick={props.onOrderClick} key={order.order.id} order={order.order} customer={order.customer} event={order.event} />
        ))
      }
    </div>
  )
}
