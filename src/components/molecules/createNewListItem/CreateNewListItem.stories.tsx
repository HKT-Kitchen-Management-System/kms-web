import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { CreateNewListItem, CreateNewListItemProps } from './CreateNewListItem';
import { colors } from '@/theme';

export default {
  title: 'Molecules/CreateNewListItem',
  component: CreateNewListItem,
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

const Template: StoryFn<CreateNewListItemProps> = (args) => <CreateNewListItem {...args} />;

export const Primary = Template.bind({});
Primary.args = {
  onClick: () => {
    alert(`add new item`)
  },
};
