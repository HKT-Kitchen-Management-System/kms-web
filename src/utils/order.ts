import { OrderProps } from "@/components/templates/order"

export function selectedMenu(order: OrderProps['order']) {
  return order.selectedMenus.length > 0
}

export function InProgress(order: OrderProps['order']): boolean {
  return order.status === 'IN_PROGRESS'
}
export function New(order: OrderProps['order']): boolean {
  return order.status === 'NEW'
}
export function Waiting(order: OrderProps['order']): boolean {
  return order.status === 'WAITING'
}

export function Completed(order: OrderProps['order']): boolean {
  return order.status === 'COMPLETED'
}

export function Terminated(order: OrderProps['order']): boolean {
  return order.status === 'TERMINATED'
}


