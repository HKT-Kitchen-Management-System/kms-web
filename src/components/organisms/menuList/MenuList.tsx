'use client'
import React from 'react';
import { Menu } from "@prisma/client";
import { useStyles } from "./styles";
import { MenuListItem } from "@/components/molecules/menuListItem";

export interface MenuListProps {
  menus: Menu[]
  selectedMenuIds: number[]
  onMenuClick: (order: Menu) => void;
  editing: boolean
}
export function MenuList(props: MenuListProps) {
  const $styles = useStyles()

  return (
    <div style={$styles.listContainer}>
      {
        props.menus.map((menu) => (
          <MenuListItem editing={props.editing} onClick={props.onMenuClick} menu={menu} key={menu.id} checked={props.selectedMenuIds.includes(menu.id)} />
        ))
      }
    </div>
  )
}
