import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { OrderListItem, OrderListItemProps } from './OrderListItem';
import * as fakeData from '@/../types/fake-data';
import { Order } from '@prisma/client';
import { colors } from '@/theme';

export default {
  title: 'Molecules/OrderListItem',
  component: OrderListItem,
  parameters: {
    backgrounds: {
      values: [
        {
          value: colors.background
        },
      ],
    },
  },
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<OrderListItemProps> = (args) => <OrderListItem {...args} />;

const order: Order = fakeData.fakeOrderComplete() as any
const event = fakeData.fakeEvent() as any
const customer = fakeData.fakeCustomer() as any

export const Primary = Template.bind({});
Primary.args = {
  order: { ...order, id: 123 },
  event,
  customer,
  onClick: (order) => {
    alert(`Order ${order.id} clicked`)
  },
};
