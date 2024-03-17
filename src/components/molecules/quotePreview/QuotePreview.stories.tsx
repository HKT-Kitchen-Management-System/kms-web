import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { QuotePreview, QuotePreviewProps } from './QuotePreview';
import * as fakeData from '@/../types/fake-data';
import { Order } from '@prisma/client';
import { colors } from '@/theme';
import { fakeMenusWithItems } from '../../../../types';
import { MenuWithItems } from '@/types';

export default {
  title: 'Molecules/QuotePreview',
  component: QuotePreview,
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<QuotePreviewProps> = (args) => (
  <div style={{ height: '100vh', width: '100vw' }}>
    <QuotePreview {...args} />
  </div>
)

const order: Order = fakeData.fakeOrderComplete() as any
const event = fakeData.fakeEvent() as any
const customer = fakeData.fakeCustomer() as any
const menus: MenuWithItems[] = fakeMenusWithItems() as any


export const Primary = Template.bind({});
Primary.args = {
  order: { ...order, id: 123 },
  event,
  menus,
  customer,
};
