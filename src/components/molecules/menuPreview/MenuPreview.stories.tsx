import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { MenuPreview, MenuPreviewProps } from './MenuPreview';
import * as fakeData from '@/../types/fake-data';
import { Order } from '@prisma/client';
import { fakeMenusWithItems } from '../../../../types';
import { MenuWithItems } from '@/types';

export default {
  title: 'Molecules/MenuPreview',
  component: MenuPreview,
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<MenuPreviewProps> = (args) => (
  <div style={{ height: '100vh', width: '100vw' }}>
    <MenuPreview {...args} />
  </div>
)

const order: Order = fakeData.fakeOrderComplete() as any
const event = fakeData.fakeEvent() as any
const customer = fakeData.fakeCustomer() as any
const menu: MenuWithItems = fakeMenusWithItems()[0] as any


export const Primary = Template.bind({});
Primary.args = {
  order: { ...order, id: 123 },
  event,
  menu,
  customer,
};
