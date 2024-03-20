import React from 'react';
import { PDFViewer } from '@react-pdf/renderer';
import { Meta, StoryFn } from '@storybook/react';
import * as fakeData from '@/../types/fake-data';
import { fakeMenusWithItems } from '@/../types/customFakeData';
import { Order } from '@prisma/client';
import { colors } from '@/theme';
import { MenuPdf, MenuPdfProps } from './MenuPdf';
import { MenuWithItems } from '@/types';

export default {
  title: 'Atoms/MenuPdf',
  component: MenuPdf,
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

const Template: StoryFn<MenuPdfProps> = (args) => (
  <PDFViewer style={{ width: '100%', height: '100vh' }}>
    <MenuPdf {...args} />
  </PDFViewer>
)

const order: Order = fakeData.fakeOrderComplete() as any
const event = fakeData.fakeEvent() as any
const customer = fakeData.fakeCustomer() as any
const menu: MenuWithItems = fakeMenusWithItems()[0] as any

export const Primary = Template.bind({});
Primary.args = {
  order: { ...order, id: 123 },
  event,
  customer,
  menu,
};
