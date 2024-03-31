import React from 'react';
import { PDFViewer } from '@react-pdf/renderer';
import { Meta, StoryFn } from '@storybook/react';
import * as fakeData from '@/../types/fake-data';
import { fakeMenusWithItems } from '@/../types/customFakeData';
import { Order } from '@prisma/client';
import { colors } from '@/theme';
import { MenuOptionsPdf, MenuOptionsPdfProps } from './MenuOptionsPdf';
import { MenuWithItems } from '@/types';

export default {
  title: 'Atoms/QuotePdf',
  component: MenuOptionsPdf,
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

const Template: StoryFn<MenuOptionsPdfProps> = (args) => (
  <PDFViewer style={{ width: '100%', height: '100vh' }}>
    <MenuOptionsPdf {...args} />
  </PDFViewer>
)

const order: Order = fakeData.fakeOrderComplete() as any
const event = fakeData.fakeEvent() as any
const customer = fakeData.fakeCustomer() as any
const menus: MenuWithItems[] = fakeMenusWithItems() as any
//
// for (let i = 0; i < 5; i++) {
//   menus.push(fakeData.fakeMenuComplete())
// }


export const Primary = Template.bind({});
Primary.args = {
  order: { ...order, id: 123 },
  event,
  customer,
  // menus,
};
