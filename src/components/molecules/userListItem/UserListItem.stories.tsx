import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { UserListItem, UserListItemProps } from './UserListItem';
import * as fakeData from '@/../types/fake-data';
import { Menu, Order } from '@prisma/client';
import { colors } from '@/theme';

// Example data

const user = {
  firstName: "William",
  lastName: "Friend",
  role: "Administrator"
} as any

export default {
  title: 'Molecules/UserListItem',
  component: UserListItem,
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

const Template: StoryFn<UserListItemProps> = (args) => <UserListItem {...args} />;

export const Primary = Template.bind({});
Primary.args = {
  user,
  checked: false,
  editing: false,
  onClick: (user) => {
    alert(`User ${user.id} clicked`)
  },
};

