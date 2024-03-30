import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { OrderTable, OrderTableProps } from './OrderTable';
import { fakeCustomerComplete, fakeEventComplete, fakeOrderComplete, fakeShiftComplete, fakeUserComplete } from '../../../../types/fake-data1';
import { OrderWithMenuOptionsAndShifts } from '@/types';

export default {
  title: 'Organisms/OrderTable',
  component: OrderTable,
  parameters: {
  },
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<OrderTableProps> = (args) => {
  return (
    <div style={{
    }}>
      <OrderTable {...args} />
    </div>
  )
}

const fakeOrders = Array.from({ length: 100 }, (_, i) => fakeOrderComplete())
const fakeShifts: OrderWithMenuOptionsAndShifts['shifts'] = Array.from({ length: 100 }, (_, i) => fakeShiftComplete()) as OrderWithMenuOptionsAndShifts['shifts']
const test: OrderWithMenuOptionsAndShifts['shifts'][0] = {} as OrderWithMenuOptionsAndShifts['shifts'][0]
test.maxResponseTime
const fakeOrderWithShifts = fakeOrders.map((order) => {
  const orderWithShifts: OrderWithMenuOptionsAndShifts = {
    customer: fakeCustomerComplete(),
    ...order,
    shifts: fakeShifts,
    event: fakeEventComplete(),
    MenuOptionPositions: [],
    menuOptions: [],
  }
  return orderWithShifts
})
export const Past = Template.bind({});
Past.args = {
  orders: fakeOrderWithShifts as OrderWithMenuOptionsAndShifts[],
  type: 'Past',
  onRowClicked(row) {
    alert('Row clicked')
  },
};

export const New = Template.bind({});
New.args = {
  orders: fakeOrderWithShifts as OrderWithMenuOptionsAndShifts[],
  onRowClicked(row) {
    alert('Row clicked')
  },
  type: 'New'
};

export const Active = Template.bind({});
Active.args = {
  orders: fakeOrderWithShifts as OrderWithMenuOptionsAndShifts[],
  onRowClicked(row) {
    alert('Row clicked')
  },
  type: 'Active'
};

