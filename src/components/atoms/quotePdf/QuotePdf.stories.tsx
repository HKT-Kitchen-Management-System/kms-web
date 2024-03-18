import React from 'react';
import { PDFViewer } from '@react-pdf/renderer';
import { Meta, StoryFn } from '@storybook/react';
import * as fakeData from '@/../types/fake-data';
import { fakeMenuWithItems, fakeMenusWithItems } from '@/../types/customFakeData';
import { Meal, Menu, Order } from '@prisma/client';
import { colors } from '@/theme';
import { QuotePdf, QuotePdfProps } from './QuotePdf';
import { MenuWithItems } from '@/types';

export default {
  title: 'Atoms/QuotePdf',
  component: QuotePdf,
  parameters: {
    layout: 'fullscreen',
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

const Template: StoryFn<QuotePdfProps> = (args) => (
  <PDFViewer style={{ width: '100%', height: '100vh' }}>
    <QuotePdf {...args} />
  </PDFViewer>
)

const order: Order = fakeData.fakeOrderComplete() as any
const event = fakeData.fakeEvent() as any
const customer = fakeData.fakeCustomer() as any
const menus: MenuWithItems[] = fakeMenusWithItems() as any
console.log(menus)
//
// for (let i = 0; i < 5; i++) {
//   menus.push(fakeData.fakeMenuComplete())
// }


export const Primary = Template.bind({});
Primary.args = {
  order: { ...order, id: 123 },
  event,
  customer,
  menus,
};
