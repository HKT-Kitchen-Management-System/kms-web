import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { Tabs, TabsProps } from './Tabs';

export default {
  title: 'Atoms/Tabs',
  component: Tabs,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<TabsProps> = (args) => <Tabs {...args} />;

export const Primary = Template.bind({});
Primary.args = {
  tabs: {
    "Left": <div>Left</div>,
    "Middle1": <div>Middle1</div>,
    "Middle2": <div>Middle2</div>,
    "Right": <div>Right</div>
  }
};
