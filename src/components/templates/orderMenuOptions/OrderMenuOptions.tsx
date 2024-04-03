'use client'
import { Button } from "@/components/atoms/button";
import { Text } from "@/components/atoms/text";
import { MenuList } from "@/components/organisms/menuList/MenuList";
import { OrderWithMenuOptionsAndShifts } from "@/types";
import React from 'react';
import { useStyles } from "./styles";
import { OnOptionSelect } from "@/components/molecules/menuListItem";
export interface OrderMenuOptionsProps {
  handleUpdateMealPositions: (mealId: number, between: (number | null)[]) => void,
  editing: boolean,
  handleButtonClick: () => void
  possibleMenus: OrderWithMenuOptionsAndShifts['menuOptions']
  setSelectedMenus: (menus: OrderWithMenuOptionsAndShifts['menuOptions']) => void
  handleCreateNewClick: () => void
  selectedMenuIds: number[]
  selectedMenus: OrderWithMenuOptionsAndShifts['menuOptions']
  handleMenuClick: (menu: OrderWithMenuOptionsAndShifts['menuOptions']['0']) => void
  onOptionSelect: OnOptionSelect
  order: OrderWithMenuOptionsAndShifts
}

export function OrderMenuOptions(props: OrderMenuOptionsProps) {
  const $styles = useStyles()
  return (
    <div style={$styles.listWrapper}>
      <div style={$styles.editListHeader}>
        <Text text={'Menu Options'} color={'snow'} variant="h4" />
      </div>
      <div style={$styles.listContainer}>
        <MenuList
          order={props.order}
          onOptionSelect={props.onOptionSelect}
          updateMenuPositions={props.handleUpdateMealPositions}
          possibleMenus={props.possibleMenus}
          setMenus={props.setSelectedMenus}
          onCreateNewClick={props.handleCreateNewClick}
          editing={props.editing}
          selectedMenuIds={props.selectedMenuIds}
          menus={props.selectedMenus}
          onMenuClick={props.handleMenuClick}
        />
        <div style={$styles.buttonOverlayContainer}>
          <Button onClick={props.handleButtonClick} text={props.editing ? 'Save' : "Add or Remove"} iconLeft={props.editing ? 'Save' : 'ListAltIcon'} />
        </div>
      </div>
    </div>
  )
}
