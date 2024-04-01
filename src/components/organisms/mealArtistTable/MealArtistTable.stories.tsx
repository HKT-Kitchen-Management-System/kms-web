import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import { fakeUserWithMeals } from '../../../../types/fake-data1';
import { MealArtistTable, MealArtistTableProps } from './MealArtistTable';

export default {
  title: 'Organisms/MealArtistTable',
  component: MealArtistTable,
  parameters: {
  },
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<MealArtistTableProps> = (args) => {
  return (
    <div style={{
    }}>
      <MealArtistTable {...args} />
    </div>
  )
}

const fakeUsers = Array.from({ length: 100 }, (_, i) => fakeUserWithMeals())
export const Primary = Template.bind({});
Primary.args = {
  users: fakeUsers as any,
  onRowClicked: (row) => {
    alert('Row clicked')
  },
  onCreate: () => {
    alert('Create clicked')
  }
};
