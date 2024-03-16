import { Order } from "@prisma/client"

export interface MenuListViewProps {
  order: Order
}
export function MenuListView({ order }: MenuListViewProps) {
  return (
    <div>
      Menus for order #{order.id}
    </div>
  )
}
