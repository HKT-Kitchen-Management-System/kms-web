'use client'
import { SortableList } from '@/components/atoms/dndkit/SortableList';
import { CreateNewListItem } from '@/components/molecules/createNewListItem';
import { MenuListItem, OnOptionSelect } from "@/components/molecules/menuListItem";
import { OrderWithMenuOptionsAndShifts } from '@/types';
import React, { useMemo } from 'react';
import { useStyles } from "./styles";

function isItemSelected(menu: OrderWithMenuOptionsAndShifts['menuOptions'][0], selectedMenuIds: number[]) {
  return selectedMenuIds.includes(menu.id)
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
  onOptionSelect: OnOptionSelect
  order: OrderWithMenuOptionsAndShifts
}

export function MenuList(props: MenuListProps) {
  const $styles = useStyles()

  const visibleItems = useMemo(() => {
    if (props.editing) {
      return [...props.menus, ...props.possibleMenus]
    }
    return [...props.menus, ...props.possibleMenus].filter((menu) => isItemSelected(menu, props.selectedMenuIds))
  }, [props.editing, props.menus, props.possibleMenus, props.selectedMenuIds])


  if (!props.menus) return null

  function handleChangedItems(items: MenuListProps['menus'], movedItemId: number, betweenItemIds: (number | null)[]) {
    props.setMenus(items)
    props.updateMenuPositions(movedItemId, betweenItemIds)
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
                order={props.order}
                onOptionSelect={props.onOptionSelect}
                dragHandle={<SortableList.DragHandle />}
                editing={props.editing}
                onClick={props.onMenuClick}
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

