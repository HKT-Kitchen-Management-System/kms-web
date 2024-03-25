import { SortableList } from '@/components/atoms/dndkit/SortableList';
import { MealListItem } from '@/components/molecules/mealListItem';
import { MenuWithItems } from '@/types';
import React, { useMemo } from 'react';
import { useStyles } from "./styles";

export interface MealListProps {
  meals: MenuWithItems['items']
  selectedMealIds: number[]
  onMealClick: (meal: MenuWithItems['items'][0]) => void;
  editing: boolean
  setMeals: (meals: MenuWithItems['items']) => void
  updateMealPositions: (mealId: number, betweenMealIds: (number | null)[]) => void
  menu: MenuWithItems
  setMenu: (menu: MenuWithItems) => void
}
const handleMealClick = (meal: MenuWithItems['items'][0], onMealClick: (meal: MenuWithItems['items'][0]) => void) => {
  onMealClick(meal);
};

function isItemSelected(meal: MenuWithItems['items'][0], selectedMenuIds: number[]) {
  return selectedMenuIds.includes(meal.id)
}

export function MealList(props: MealListProps) {
  const classes = useStyles();

  const visibleItems = useMemo(() => {
    if (props.editing) {
      return props.meals
    }
    return props.meals.filter((menu) => isItemSelected(menu, props.selectedMealIds))
  }, [props.editing, props.meals, props.selectedMealIds])

  function handleChangedItems(items: MenuWithItems['items'], movedItemId: number, betweenItemIds: (number | null)[]) {
    props.setMeals(items)
    props.updateMealPositions(movedItemId, betweenItemIds)
  }

  return (
    <div style={classes.listContainer}>
      <SortableList
        containerStyles={{ paddingBottom: '80px' }}
        items={visibleItems}
        onChange={handleChangedItems}
        renderItem={(item) => (
          <SortableList.Item id={item.id}>
            <div className='flex w-full'>
              {!props.editing && <SortableList.DragHandle />}
              <MealListItem
                editing={props.editing}
                onClick={() => handleMealClick(item, props.onMealClick)}
                meal={item}
                checked={isItemSelected(item, props.selectedMealIds)}
              />
            </div>
          </SortableList.Item>
        )}
      />
    </div>
  );
}
