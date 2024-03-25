import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { UserListItem } from './UserListItem';
import * as fakeData from '@/../types/fake-data';
import { Menu, Order } from '@prisma/client';
import { colors } from '@/theme';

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

const Template: StoryFn = (args) => <UserListItem {...args} />;

