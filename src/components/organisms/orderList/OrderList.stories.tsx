import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import * as fakeData from '@/../types/fake-data';
import { OrderList, OrderListProps } from './OrderList';
import { OrderListItemProps } from '@/components/molecules/orderListItem';

export default {
  title: 'Organisms/OrderList',
  component: OrderList,
  parameters: {
  },
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<OrderListProps> = (args) => (
  <div style={{
    width: '100%',
  }}>
    <OrderList {...args} />
  </div>
)

const orders = []
for (let i = 0; i < 5; i++) {
  const order = fakeData.fakeOrderComplete() as any
  const event = fakeData.fakeEvent() as any
  const customer = fakeData.fakeCustomer() as any

  orders.push({
    order: { ...order, id: `${i}` },
    event,
    customer,
  })
}

export const Primary = Template.bind({});
Primary.args = {
  orders,
  onOrderClick: (order) => { alert(`Order ${order.id} clicked`) },
};

