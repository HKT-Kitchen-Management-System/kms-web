import React from 'react'
import { SubMenu as RPSubMenu } from 'react-pro-sidebar'
export interface SubMenuProps {
  label: string
  children: React.ReactNode
  open: boolean
}

export function SubMenu(props: SubMenuProps) {
  return (
    <RPSubMenu defaultOpen={props.open} label={props.label}>
      {props.children}
    </RPSubMenu>
  )
}

