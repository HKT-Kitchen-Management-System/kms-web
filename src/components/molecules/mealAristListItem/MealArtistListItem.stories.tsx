import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { MealArtistListItem, MealArtistListItemProps } from './MealArtistListItem';
import { colors } from '@/theme';

export default {
  title: 'Molecules/MealArtistListItem',
  component: MealArtistListItem,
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

const Template: StoryFn<MealArtistListItemProps> = (args) => <MealArtistListItem {...args} />;

const meal = {
  name: "Masala Veg Wrap",
  description: 'Handmade roti flatbread stuffed with Hyderabadi style turmeric laced mixed vegetables, fragrant spices and yoghurt and mint sauce. (V)'
} as any

export const Primary = Template.bind({});
Primary.args = {
  mealArtist: meal,
  checked: false,
  editing: false,
  onClick: ((order: any) => {
    alert(`Order ${order.id} clicked`)
  }) as any,
};

export const Checked = Template.bind({});
Checked.args = {
  mealArtist: meal,
  checked: true,
  editing: true,
  onClick: ((order: any) => {
    alert(`Order ${order.id} clicked`)
  }) as any,
};

export const UnChecked = Template.bind({});
UnChecked.args = {
  mealArtist: meal,
  editing: true,
  checked: false,
  onClick: ((order: any) => {
    alert(`Order ${order.id} clicked`)
  }) as any,
};
