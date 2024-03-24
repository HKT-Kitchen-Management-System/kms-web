import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import * as fakeData from '@/../types/fake-data';
import { MenuDetails, MenuDetailsProps } from './MenuDetails';
import { Button } from '@/components/atoms/button';
import { Meal } from '@prisma/client';

export default {
  title: 'Templates/CreateMealModal',
  component: MenuDetails,
  parameters: {
  },
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<MenuDetailsProps> = (args) => {
  return (
    <div style={{
      width: '100%',
    }}>
      <MenuDetails {...args} />
    </div>
  )
}


const meals = Array.from({ length: 10 }, () => fakeData.fakeMealComplete()) as Meal[]

export const Primary = Template.bind({});
Primary.args = {
};
