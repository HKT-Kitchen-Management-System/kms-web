import { colors } from '@/theme'
import React from 'react'
import { MenuItem as RPMenuItem } from 'react-pro-sidebar'
export interface MenuItemProps {
  label: string
  active: boolean
  href?: string
}
export function MenuItem(props: MenuItemProps) {
  return (
    <RPMenuItem
      href={props.href}
      active={props.active}
      rootStyles={props.active ? {
        boxShadow: `inset 10px 0 0 0 ${colors.teal};`,
        backgroundColor: 'transparent',
      } : {}}
      style={props.active ? {
        fontWeight: "bold",
        color: "#07A991"
      } : {}}
    >
      {props.label}
    </RPMenuItem>
  )
}


