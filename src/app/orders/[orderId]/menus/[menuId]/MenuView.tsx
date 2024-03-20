'use client'
import { MenuWithItems } from "@/types"
import { Menu } from "@prisma/client"

export interface MenuViewProps {
  menu: MenuWithItems
}
export function MenuView(props: MenuViewProps) {
  return (
    <div>
      <div>
        <h1>Menu {props.menu.id}</h1>
      </div>
    </div>
  )
}
