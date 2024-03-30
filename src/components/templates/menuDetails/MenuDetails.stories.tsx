import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { MenuDetails, MenuDetailsProps } from './MenuDetails';

export default {
  title: 'Templates/MenuDetails',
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

export const Primary = Template.bind({});
Primary.args = {
};
