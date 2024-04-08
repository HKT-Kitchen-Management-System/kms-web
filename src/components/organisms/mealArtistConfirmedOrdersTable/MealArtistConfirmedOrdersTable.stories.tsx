import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import { MealArtistConfirmedOrdersTable, MealArtistConfirmedOrdersTableProps } from './MealArtistConfirmedOrdersTable';
import { fakeOrderCompleteWithEventAndShifts } from '../../../../types/fake-data1';

export default {
  title: 'Organisms/MealArtistConfirmedOrdersTable',
  component: MealArtistConfirmedOrdersTable,
  parameters: {
  },
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<MealArtistConfirmedOrdersTableProps> = (args) => {
  return (
    <div style={{
    }}>
      <MealArtistConfirmedOrdersTable {...args} />
    </div>
  )
}

const fakeOrders = Array.from({ length: 10 }, (_, i) => fakeOrderCompleteWithEventAndShifts())
export const Primary = Template.bind({});
// Primary.args = {
//   orders: fakeOrders,
//   orderId: '123',
//   onRowClicked: (row) => {
//     alert('Row clicked')
//   },
//   onCreate: () => {
//     alert('Create clicked')
//   }
// };
