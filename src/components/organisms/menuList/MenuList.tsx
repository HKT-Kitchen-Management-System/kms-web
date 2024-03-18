'use client'
import React from 'react';
import { Menu } from "@prisma/client";
import { useStyles } from "./styles";
import { MenuListItem } from "@/components/molecules/menuListItem";
import { CreateNewListItem } from '@/components/molecules/createNewListItem';

export interface MenuListProps {
  menus: Menu[]
  selectedMenuIds: number[]
  onMenuClick: (order: Menu) => void;
  editing: boolean
  onCreateNewClick: () => void
}
export function MenuList(props: MenuListProps) {
  const $styles = useStyles()

  return (
    <div style={$styles.listContainer}>
      <CreateNewListItem onClick={props.onCreateNewClick} />
      {
        props.menus.map((menu) => (
          <MenuListItem editing={props.editing} onClick={props.onMenuClick} menu={menu} key={menu.id} checked={props.selectedMenuIds.includes(menu.id)} />
        ))
      }
    </div>
  )
}
