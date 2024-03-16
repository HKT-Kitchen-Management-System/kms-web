'use client'
import { Order, Event, Customer } from "@prisma/client";
import { useStyles } from "./styles";
import { Text } from "@/components/atoms/text";
import { ButtonWrapper } from "@/components/atoms/buttonWrapper";

export interface OrderListItemProps {
  order: Order
  event: Event
  customer: Customer
  onClick: (order: Order) => void
}
export function OrderListItem(props: OrderListItemProps) {
  const $styles = useStyles()
  function handleClick() {
    props.onClick(props.order)
  }
  return (
    <ButtonWrapper fullWidth onClick={handleClick}>
      <div style={$styles.root}>
        <div style={$styles.left}>
          <Text text={`#${props.order.id}`} variant="body1" />
          <Text text={`${props.event.start.toLocaleDateString()}`} variant="body1" />
        </div>
        <div style={$styles.middle}>
          <Text text={`${props.customer.name}`} variant="body1" />
        </div>
        <div style={$styles.right}>
          <Text text={`${props.order.status}`} variant="body1" />
        </div>
      </div>
    </ButtonWrapper>
  )
}
