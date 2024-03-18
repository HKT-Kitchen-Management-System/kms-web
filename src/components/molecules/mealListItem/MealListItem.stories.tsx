import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { MealListItem, MealListItemProps } from './MealListItem';
import { colors } from '@/theme';

export default {
  title: 'Molecules/MealListItem',
  component: MealListItem,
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

const Template: StoryFn<MealListItemProps> = (args) => <MealListItem {...args} />;

const meal = {
  name: "Masala Veg Wrap",
  description: 'Handmade roti flatbread stuffed with Hyderabadi style turmeric laced mixed vegetables, fragrant spices and yoghurt and mint sauce. (V)'
} as any

export const Primary = Template.bind({});
Primary.args = {
  meal: meal,
  checked: false,
  editing: false,
  onClick: (order) => {
    alert(`Order ${order.id} clicked`)
  },
};

export const Checked = Template.bind({});
Checked.args = {
  meal: meal,
  checked: true,
  editing: true,
  onClick: (order) => {
    alert(`Order ${order.id} clicked`)
  },
};

export const UnChecked = Template.bind({});
UnChecked.args = {
  meal: meal,
  editing: true,
  checked: false,
  onClick: (order) => {
    alert(`Order ${order.id} clicked`)
  },
};
