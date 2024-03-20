import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { Sidebar, SidebarProps } from './Sidebar';

export default {
  title: 'Organisms/Sidebar',
  component: Sidebar,
  parameters: {
  },
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<SidebarProps> = (args) => (
  <div style={{
    width: '100%',
  }}>
    <Sidebar {...args} />
  </div>
)

export const Primary = Template.bind({});
Primary.args = {
};

