import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import { fakeUserWithMeals } from '../../../../types/fake-data1';
import { MealArtistAvailabilityTable, MealArtistAvailabilityTableProps } from './MealArtistAvailabilityTable';

export default {
  title: 'Organisms/MealArtistAvailabilityTable',
  component: MealArtistAvailabilityTable,
  parameters: {
  },
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<MealArtistAvailabilityTableProps> = (args) => {
  return (
    <div style={{
    }}>
      <MealArtistAvailabilityTable {...args} />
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
