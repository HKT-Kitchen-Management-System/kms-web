import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import * as fakeData from '@/../types/fake-data';
import { Meal } from '@prisma/client';
import { MenuDetails } from '../menuDetails';
import { OrderMenuOptions, OrderMenuOptionsProps } from '.';

export default {
  title: 'Templates/OrderMenuOptions',
  component: OrderMenuOptions,
  parameters: {
  },
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<OrderMenuOptionsProps> = (args) => {
  return (
    <div style={{
      width: '100%',
    }}>
      <OrderMenuOptions {...args} />
    </div>
  )
}


const meals = Array.from({ length: 10 }, () => fakeData.fakeMealComplete()) as Meal[]

export const Primary = Template.bind({});
Primary.args = {
};
