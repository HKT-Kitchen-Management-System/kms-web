import React, { useCallback, useEffect, useState } from 'react';
import { useStyles } from "./styles";
import { CreateNewListItem } from '@/components/molecules/createNewListItem';
import { DndItem, DndList } from '@/components/atoms/dndList/DndList';
import { MenuWithItems } from '@/types';
import { MealListItem } from '@/components/molecules/mealListItem';

export interface MealListProps {
  meals: MenuWithItems['items']
  selectedMealIds: number[]
  onMealClick: (meal: MenuWithItems['items'][0]) => void;
  editing: boolean
  onCreateNewClick: () => void
  setMeals: (meals: MenuWithItems['items']) => void
}
const handleMealClick = (meal: MenuWithItems['items'][0], updateItems: () => void, onMealClick: (meal: MenuWithItems['items'][0]) => void) => {
  updateItems();
  onMealClick(meal);
};

export function MealList(props: MealListProps) {
  const classes = useStyles();
  const [items, setItems] = useState<DndItem[]>([]);


  const updateItems = useCallback(() => {
    const filteredMeals = props.meals.filter(meal => props.editing || props.selectedMealIds.includes(meal.id));
    const newItems = filteredMeals.map(meal => ({
      id: meal.id.toString(),
      content: <MealListItem editing={props.editing} onClick={() => handleMealClick(meal, updateItems, props.onMealClick)}
        meal={meal} checked={props.selectedMealIds.includes(meal.id)} />
    }));
    setItems(newItems);
  }, [props.editing, props.meals, props.selectedMealIds, props.onMealClick])

  useEffect(() => {
    updateItems();
  }, [props.editing, props.meals, props.selectedMealIds, updateItems]);


  return (
    <div style={classes.listContainer}>
      <DndList
        setItems={(updatedItems: DndItem[]) => {
          setItems(updatedItems);
          props.setMeals(updatedItems.map(item => props.meals.find(meal => meal.id === parseInt(item.id))!));
        }}
        items={items}
        getListItemStyle={(isDragging: boolean) => ({
          marginBottom: '8px',
        })}
        getListContainerStyle={(isDraggingOver: boolean) => ({
          width: '100%',
          height: '100%',
        })}
      />
    </div>
  );
}
