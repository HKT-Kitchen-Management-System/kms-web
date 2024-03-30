import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { Order, OrderProps } from '.';
import { OrderWithMenuOptionsAndShifts } from '@/types';
import { fakeCustomerComplete, fakeEventComplete, fakeOrderComplete, fakeShiftComplete } from '../../../../types/fake-data1';

export default {
  title: 'Templates/Order',
  component: Order,
  parameters: {
  },
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<OrderProps> = (args) => {
  return (
    <div style={{
      width: '80vw',
    }}>
      <Order {...args} />
    </div>
  )
}

const fakeOrders = Array.from({ length: 1 }, (_, i) => fakeOrderComplete())
const fakeShifts: OrderWithMenuOptionsAndShifts['shifts'] = Array.from({ length: 1 }, (_, i) => fakeShiftComplete()) as OrderWithMenuOptionsAndShifts['shifts']
const fakeOrderWithShifts = fakeOrders.map((order) => {
  const orderWithShifts: OrderWithMenuOptionsAndShifts = {
    customer: fakeCustomerComplete(),
    ...order,
    status: 'NEW',
    shifts: fakeShifts,
    event: fakeEventComplete(),
    MenuOptionPositions: [],
    menuOptions: [],
  }
  return orderWithShifts
})
export const New = Template.bind({});
New.args = {
  order: fakeOrderWithShifts[0] as OrderWithMenuOptionsAndShifts,
};
export const Waiting = Template.bind({});
Waiting.args = {
  order: { ...fakeOrderWithShifts[0], status: 'WAITING' } as OrderWithMenuOptionsAndShifts,
};

export const InProgressWithSelectedMenu = Template.bind({});
InProgressWithSelectedMenu.args = {
  order: { ...fakeOrderWithShifts[0], status: 'IN_PROGRESS', selectedMenuId: 123 } as OrderWithMenuOptionsAndShifts,
};
export const InProgressWithNoSelectedMenu = Template.bind({});
InProgressWithNoSelectedMenu.args = {
  order: { ...fakeOrderWithShifts[0], status: 'IN_PROGRESS', selectedMenuId: null } as OrderWithMenuOptionsAndShifts,
};

export const Completed = Template.bind({});
Completed.args = {
  order: { ...fakeOrderWithShifts[0], status: 'COMPLETED' } as OrderWithMenuOptionsAndShifts,
};

export const Ready = Template.bind({});
Ready.args = {
  order: { ...fakeOrderWithShifts[0], status: 'READY' } as OrderWithMenuOptionsAndShifts,
};

export const Terminated = Template.bind({});
Terminated.args = {
  order: { ...fakeOrderWithShifts[0], status: 'TERMINATED' } as OrderWithMenuOptionsAndShifts,
};
