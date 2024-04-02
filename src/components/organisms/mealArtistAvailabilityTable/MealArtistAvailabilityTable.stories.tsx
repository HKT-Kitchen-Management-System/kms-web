import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import { MealArtistAvailabilityTable, MealArtistAvailabilityTableProps } from './MealArtistAvailabilityTable';
import { fakeShiftComplete } from '../../../../types/fake-data1';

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

const fakeShifts = Array.from({ length: 10 }, (_, i) => fakeShiftComplete())
export const AdminView = Template.bind({});
AdminView.args = {
  shifts: fakeShifts,
  viewer: 'admin',
  orderId: '123',
  handleAvailabilityChange: (row, status) => { },
  onRowClicked: (row) => {
    alert('Row clicked')
  },
  onCreate: () => {
    alert('Create clicked')
  }
};
export const MealArtistView = Template.bind({});
MealArtistView.args = {
  shifts: fakeShifts,
  viewer: 'mealArtist',
  orderId: '123',
  title: 'Your Availability',
  disableSearch: true,
  handleAvailabilityChange: (row, status) => { },
  onRowClicked: (row) => {
    alert('Row clicked')
  },
  onCreate: () => {
    alert('Create clicked')
  }
};
