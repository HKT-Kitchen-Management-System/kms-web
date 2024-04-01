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
export const Primary = Template.bind({});
Primary.args = {
  shifts: fakeShifts,
  orderId: '123',
  onRowClicked: (row) => {
    alert('Row clicked')
  },
  onCreate: () => {
    alert('Create clicked')
  }
};
