'use client'
import React, { useEffect, useMemo } from 'react';
import { useStyles } from "./styles";
import { MenuListItem } from "@/components/molecules/menuListItem";
import { CreateNewListItem } from '@/components/molecules/createNewListItem';
import { DndItem, DndList } from '@/components/atoms/dndList/DndList';
import { OrderWithMenuOptionsAndShifts } from '@/types';


function getItems(menus: OrderWithMenuOptionsAndShifts['menuOptions'], selectedMenuIds: number[], onMenuClick: (menu: OrderWithMenuOptionsAndShifts['menuOptions']['0']) => void, editing: boolean, possibleMenus: OrderWithMenuOptionsAndShifts['menuOptions']) {
  const items: DndItem[] = []
  for (let menu of menus) {
    items.push({
      id: menu.id.toString(),
      content: <MenuListItem editing={editing} onClick={onMenuClick} menu={menu} checked={selectedMenuIds.includes(menu.id)} />
    })
  }

  for (let menu of possibleMenus) {
    items.push({
      id: menu.id.toString(),
      content: <MenuListItem editing={editing} onClick={onMenuClick} menu={menu} checked={selectedMenuIds.includes(menu.id)} />
    })
  }

  return items
}

function isItemSelected(item: DndItem, selectedMenuIds: number[]) {
  return selectedMenuIds.includes(parseInt(item.id))
}


export interface MenuListProps {
  menus: OrderWithMenuOptionsAndShifts['menuOptions']
  selectedMenuIds: number[]
  onMenuClick: (menu: OrderWithMenuOptionsAndShifts['menuOptions']['0']) => void;
  editing: boolean
  onCreateNewClick: () => void
  setMenus: (menus: OrderWithMenuOptionsAndShifts['menuOptions']['0'][]) => void
  possibleMenus: OrderWithMenuOptionsAndShifts['menuOptions']
  updateMenuPositions: (menuId: number, betweenMenuIds: (number | null)[]) => void
}

export function MenuList(props: MenuListProps) {
  const $styles = useStyles()

  const [items, setItems] = React.useState<DndItem[]>(getItems(props.menus, props.selectedMenuIds, props.onMenuClick, props.editing, props.possibleMenus))
  const visibleItems = useMemo(() => {
    if (props.editing) {
      return items
    }
    return items.filter((item) => isItemSelected(item, props.selectedMenuIds))
  }, [items, props.editing])

  useEffect(() => {
    setItems(getItems(props.menus, props.selectedMenuIds, props.onMenuClick, props.editing, props.possibleMenus))
  }, [props.possibleMenus, props.menus, props.editing, props.selectedMenuIds, props.onMenuClick])


  if (!props.menus) return null
  function updateItemPosition(itemId: number, betweenItemIds: (number | null)[]) {
    props.updateMenuPositions(itemId, betweenItemIds);
  }


  return (
    <div style={$styles.listContainer}>
      {props.editing && <CreateNewListItem onClick={props.onCreateNewClick} />}
      <DndList
        disabled={props.editing}
        updateItemPosition={updateItemPosition}
        setItems={(items: DndItem[]) => {
          setItems(items)
          // setItems(props.menus.map((menu) => ({
          //   id: menu.id.toString(),
          //   content: <MenuListItem editing={props.editing} onClick={props.onMenuClick} menu={menu} checked={props.selectedMenuIds.includes(menu.id)} />
          // })))
          props.setMenus(items.map((item) => props.menus.find((menu) => `${menu.id}` === item.id)) as OrderWithMenuOptionsAndShifts['menuOptions'])
        }}
        items={visibleItems}
        getListItemStyle={(isDragging: boolean) => ({
          paddingBottom: 8,
          paddingTop: 8,
        })}
        getListContainerStyle={(isDraggingOver: boolean) => ({
          width: '100%',
          height: '100%',
        })}
      />
    </div>
  )
}

