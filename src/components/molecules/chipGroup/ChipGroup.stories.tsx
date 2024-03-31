import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { ChipGroup, ChipGroupProps } from './ChipGroup';

export default {
  title: 'Molecules/chipGroup',
  component: ChipGroup,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<ChipGroupProps> = (args) => <ChipGroup {...args} />;

export const Completed = Template.bind({});
Completed.args = {
  rows: [
    [
      {
        label: '3 No Response',
        type: 'gray',
        size: 'small'
      },
      {
        label: '1 Unavailable',
        type: 'red',
        size: 'small'
      },
    ],
    [

      {
        label: '3 Available',
        type: 'purple',
        size: 'small'
      },
    ]

  ]
};
