import { OrderProps } from "@/components/templates/order"
import { OrderWithMenuOptionsAndShifts } from "@/types"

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


export function getAvailableCounts(row: OrderWithMenuOptionsAndShifts): { available: number, unavailable: number, noResponse: number } {
  let available = 0;
  let unavailable = 0;
  let noResponse = 0;
  for (const shift of row.shifts) {
    if (shift.request.status === 'APPROVED') {
      available++;
    }
    if (shift.request.status === 'REJECTED') {
      unavailable++;
    }
    if (shift.request.status === 'PENDING') {
      noResponse++;
    }
  }
  return { available, unavailable, noResponse };
}
