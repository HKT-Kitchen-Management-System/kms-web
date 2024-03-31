import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import { fakeMealComplete, fakeUserWithMeals } from '../../../../types/fake-data1';
import { MealTable, MealTableProps } from './MealTable';

export default {
  title: 'Organisms/MealTable',
  component: MealTable,
  parameters: {
  },
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<MealTableProps> = (args) => {
  return (
    <div style={{
    }}>
      <MealTable {...args} />
    </div>
  )
}

const fakeUsers = Array.from({ length: 100 }, (_, i) => fakeUserWithMeals())
const fakeMeals = Array.from({ length: 100 }, (_, i) => fakeMealComplete())
export const Primary = Template.bind({});
Primary.args = {
  meals: fakeMeals,
  onRowClicked: (row) => {
    alert('Row clicked')
  },
  onCreate: () => {
    alert('Create clicked')
  }
};
