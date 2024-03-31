import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { OrderMenuOptions, OrderMenuOptionsProps } from '.';
import { fakeMealComplete } from '../../../../types/fake-data1';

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



export const Primary = Template.bind({});
Primary.args = {
};
