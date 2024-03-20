import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import * as fakeData from '@/../types/fake-data';
import { MealList, MealListProps } from './MealList';
import { Menu } from '@prisma/client';
import { MenuWithItems, OrderWithMenuOptionsAndShifts } from '@/types';

export default {
  title: 'Organisms/MealList',
  component: MealList,
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<MealListProps> = (args) => {
  const [selectedMealIds, setSelectedMealIds] = React.useState<number[]>(args.meals.map((meal) => meal.id))
  const [meals, setMeals] = React.useState<MenuWithItems['items']>(args.meals)

  function handleMealClick(meal: MenuWithItems['items']['0']) {
    setSelectedMealIds((prev) => {
      const index = prev.indexOf(meal.id)
      if (index === -1) {
        return [...prev, meal.id]
      }
      return prev.filter((id) => id !== meal.id)
    })
  }
  return (
    <div style={{
      width: '100%',
    }}>
      <MealList {...args}
        selectedMealIds={selectedMealIds}
        meals={meals}
        setMeals={setMeals}
        onMealClick={handleMealClick}
      />
    </div>
  )
}

const meals: MenuWithItems['items'] = Array.from({ length: 10 }, () => fakeData.fakeMealComplete()) as any

export const Editing = Template.bind({});
Editing.args = {
  meals,
  editing: true,
};

export const Viewing = Template.bind({});
Viewing.args = {
  meals,
  editing: false,
};

