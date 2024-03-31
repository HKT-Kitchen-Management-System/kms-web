import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { Chip, ChipProps } from './Chip';

export default {
  title: 'Atoms/chip',
  component: Chip,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<ChipProps> = (args) => <Chip {...args} />;

export const Completed = Template.bind({});
Completed.args = {
  label: 'Completed',
  type: 'purple'
};

export const Disabled = Template.bind({});
Disabled.args = {
  label: 'Completed',
  type: 'purple',
  disabled: true
};
