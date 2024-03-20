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

export function MealList(props: MealListProps) {
  const classes = useStyles();
  const [items, setItems] = useState<DndItem[]>([]);

  useEffect(() => {
    updateItems();
  }, [props.editing, props.meals, props.selectedMealIds]);

  const updateItems = useCallback(() => {
    const filteredMeals = props.meals.filter(meal => props.editing || props.selectedMealIds.includes(meal.id));
    const newItems = filteredMeals.map(meal => ({
      id: meal.id.toString(),
      content: <MealListItem editing={props.editing} onClick={handleMealClick} meal={meal} checked={props.selectedMealIds.includes(meal.id)} />
    }));
    setItems(newItems);
  }, [props.editing, props.meals, props.selectedMealIds]);

  const handleMealClick = (meal: MenuWithItems['items'][0]) => {
    updateItems();
    props.onMealClick(meal);
  };

  return (
    <div style={classes.listContainer}>
      <CreateNewListItem onClick={props.onCreateNewClick} />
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
