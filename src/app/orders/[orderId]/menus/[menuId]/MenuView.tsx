'use client'
import { Menu } from "@prisma/client"

export interface MenuViewProps {
  menu: Menu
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
