'use client'
import React, { useEffect } from 'react';
import { Menu } from "@prisma/client";
import { useStyles } from "./styles";
import { MenuListItem } from "@/components/molecules/menuListItem";
import { CreateNewListItem } from '@/components/molecules/createNewListItem';
import { DndItem, DndList } from '@/components/atoms/dndList/DndList';
import { MenuWithItems, OrderWithMenuOptionsAndShifts } from '@/types';
import { MealListItem } from '@/components/molecules/mealListItem';

export interface MealListProps {
  meals: MenuWithItems['items']
  selectedMealIds: number[]
  onMealClick: (meal: MenuWithItems['items']['0']) => void;
  editing: boolean
  onCreateNewClick: () => void
  setMeals: (meals: MenuWithItems['items']) => void
}
export function MealList(props: MealListProps) {
  const $styles = useStyles()

  const [items, setItems] = React.useState<DndItem[]>(props.meals.map((meal) => ({
    id: `${meal.id}`,
    content: <MealListItem editing={props.editing} onClick={props.onMealClick} meal={meal} checked={props.selectedMealIds.includes(meal.id)} />
  })))

  useEffect(() => {
    setItems(props.meals.map((meal) => ({
      id: meal.id.toString(),
      content: <MealListItem editing={props.editing} onClick={props.onMealClick} meal={meal} checked={props.selectedMealIds.includes(meal.id)} />
    })))
  }, [props.editing, props.meals, props.selectedMealIds])

  function handleMenuClick(meal: MenuWithItems['items']['0']) {
    setItems(props.meals.map((meal) => ({
      id: meal.id.toString(),
      content: <MealListItem editing={props.editing} onClick={props.onMealClick} meal={meal} checked={props.selectedMealIds.includes(meal.id)} />
    })))
    props.onMealClick(meal)
  }



  if (!props.meals) return null

  return (
    <div style={$styles.listContainer}>
      <CreateNewListItem onClick={props.onCreateNewClick} />
      <DndList
        setItems={(items: DndItem[]) => {
          setItems(props.meals.map((meal) => ({
            id: `${meal.id}`,
            content: <MealListItem editing={props.editing} onClick={props.onMealClick} meal={meal} checked={props.selectedMealIds.includes(meal.id)} />
          })))
          props.setMeals(items.map((item) => props.meals.find((meal) => `${meal.id}` === item.id)) as MenuWithItems['items'])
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
          props.meals.filter(meal => {
            props.editing ? true : props.selectedMealIds.includes(meal.id)
          }).map((meal, index: number) => (
            <MealListItem editing={props.editing} onClick={handleMenuClick} meal={meal} key={`${meal?.id} ${index}`} checked={props.selectedMealIds.includes(meal?.id)} />
          ))
        }
      </DndList>
    </div>
  )
}

