'use client'
import { SortableList } from '@/components/atoms/dndkit/SortableList';
import { CreateNewListItem } from '@/components/molecules/createNewListItem';
import { MenuListItem, OnOptionSelect } from "@/components/molecules/menuListItem";
import { OrderWithMenuOptionsAndShifts } from '@/types';
import React, { useEffect, useMemo } from 'react';
import { useStyles } from "./styles";
import { uniqBy } from '@/utils/array';

function isItemSelected(menu: OrderWithMenuOptionsAndShifts['menuOptions'][0], selectedMenuIds: number[]) {
  return selectedMenuIds.includes(menu.id)
}

function hasDuplictes(arr: any[]) {
  return new Set(arr).size !== arr.length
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
  orderId: number
}

export function MenuList(props: MenuListProps) {
  const $styles = useStyles()

  const visibleItems = useMemo(() => {
    let items
    if (!props.editing)
      items = [...props.menus, ...props.possibleMenus].filter((menu) => isItemSelected(menu, props.selectedMenuIds)).filter((menu, index, self) => self.findIndex((m) => m.id === menu.id) === index)
    else
      items = [...props.menus, ...props.possibleMenus].filter((menu, index, self) => self.findIndex((m) => m.id === menu.id) === index)
    return uniqBy(items, (item: any) => item.id)
  }, [props.editing, props.menus, props.possibleMenus, props.selectedMenuIds])

  if (!props.menus) return null

  function handleChangedItems(items: MenuListProps['menus'], movedItemId: number, betweenItemIds: (number | null)[]) {
    props.setMenus(items)
    props.updateMenuPositions(movedItemId, betweenItemIds)
  }

  function handleMenuClick(menu: OrderWithMenuOptionsAndShifts['menuOptions']['0']) {
    props.onMenuClick(menu)
  }


  return (
    <div style={$styles.listContainer}>
      {props.editing && <CreateNewListItem onClick={props.onCreateNewClick} />}
      <SortableList
        items={visibleItems}
        onChange={handleChangedItems}
        renderItem={(item) => (
          <SortableList.Item id={item.id}>
            <div className='flex w-full'>
              <MenuListItem
                orderId={props.orderId}
                dragHandle={<SortableList.DragHandle />}
                editing={props.editing}
                onClick={handleMenuClick}
                menu={item}
                checked={props.selectedMenuIds.includes(item.id)}
              />

            </div>
          </SortableList.Item>
        )}
      />
    </div>
  )
}

