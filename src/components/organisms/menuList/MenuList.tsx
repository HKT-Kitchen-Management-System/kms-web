'use client'
import React, { useEffect } from 'react';
import { Menu } from "@prisma/client";
import { useStyles } from "./styles";
import { MenuListItem } from "@/components/molecules/menuListItem";
import { CreateNewListItem } from '@/components/molecules/createNewListItem';
import { DndItem, DndList } from '@/components/atoms/dndList/DndList';
import { OrderWithMenuOptionsAndShifts } from '@/types';

export interface MenuListProps {
  menus: OrderWithMenuOptionsAndShifts['menuOptions']
  selectedMenuIds: number[]
  onMenuClick: (menu: OrderWithMenuOptionsAndShifts['menuOptions']['0']) => void;
  editing: boolean
  onCreateNewClick: () => void
  setMenus: (menus: OrderWithMenuOptionsAndShifts['menuOptions']['0'][]) => void
}
export function MenuList(props: MenuListProps) {
  const $styles = useStyles()

  const [items, setItems] = React.useState<DndItem[]>(props.menus.map((menu) => ({
    id: menu.id.toString(),
    content: <MenuListItem editing={props.editing} onClick={props.onMenuClick} menu={menu} checked={props.selectedMenuIds.includes(menu.id)} />
  })))

  useEffect(() => {
    setItems(props.menus.map((menu) => ({
      id: menu.id.toString(),
      content: <MenuListItem editing={props.editing} onClick={props.onMenuClick} menu={menu} checked={props.selectedMenuIds.includes(menu.id)} />
    })))
  }, [props.editing, props.menus, props.selectedMenuIds])

  function handleMenuClick(menu: OrderWithMenuOptionsAndShifts['menuOptions']['0']) {
    setItems(props.menus.map((menu) => ({
      id: menu.id.toString(),
      content: <MenuListItem editing={props.editing} onClick={props.onMenuClick} menu={menu} checked={props.selectedMenuIds.includes(menu.id)} />
    })))
    props.onMenuClick(menu)
  }



  if (!props.menus) return null

  return (
    <div style={$styles.listContainer}>
      {!props.editing && <CreateNewListItem onClick={props.onCreateNewClick} />}
      <DndList
        setItems={(items: DndItem[]) => {
          setItems(props.menus.map((menu) => ({
            id: menu.id.toString(),
            content: <MenuListItem editing={props.editing} onClick={props.onMenuClick} menu={menu} checked={props.selectedMenuIds.includes(menu.id)} />
          })))
          props.setMenus(items.map((item) => props.menus.find((menu) => `${menu.id}` === item.id)) as OrderWithMenuOptionsAndShifts['menuOptions'])
        }}
        items={items}
        getListItemStyle={(isDragging: boolean) => ({
          marginBottom: '8px',
        })}
        getListContainerStyle={(isDraggingOver: boolean) => ({
          width: '100%',
          height: '100%',
        })}
      >
        {
          props.menus.map((menu, index: number) => (
            <MenuListItem editing={props.editing} onClick={handleMenuClick} menu={menu} key={`${menu?.id} ${index}`} checked={props.selectedMenuIds.includes(menu?.id)} />
          ))
        }
      </DndList>
    </div>
  )
}

