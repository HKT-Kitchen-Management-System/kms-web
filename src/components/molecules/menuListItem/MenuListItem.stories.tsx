import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { MenuListItem, MenuListItemProps } from './MenuListItem';
import * as fakeData from '@/../types/fake-data';
import { Menu, Order } from '@prisma/client';
import { colors } from '@/theme';

export default {
  title: 'Molecules/MenuListItem',
  component: MenuListItem,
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

const Template: StoryFn<MenuListItemProps> = (args) => <MenuListItem {...args} />;

const menu = {
  name: "Masala Veg Wrap",
  description: 'Handmade roti flatbread stuffed with Hyderabadi style turmeric laced mixed vegetables, fragrant spices and yoghurt and mint sauce. (V)'
} as any

export const Primary = Template.bind({});
Primary.args = {
  menu,
  checked: false,
  onOptionSelect: (option: string) => { },
  editing: false,
  onClick: (order) => {
    alert(`Order ${order.id} clicked`)
  },
};

export const Checked = Template.bind({});
Checked.args = {
  menu,
  onOptionSelect: (option: string) => { },
  checked: true,
  editing: true,
  onClick: (order) => {
    alert(`Order ${order.id} clicked`)
  },
};

export const UnChecked = Template.bind({});
UnChecked.args = {
  menu,
  editing: true,
  onOptionSelect: (option: string) => { },
  checked: false,
  onClick: (order) => {
    alert(`Order ${order.id} clicked`)
  },
};
