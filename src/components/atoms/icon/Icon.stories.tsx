import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { Icon, IconProps } from './Icon';
import { colors } from '@/theme';

export default {
  title: 'Atoms/Icon',
  component: Icon,
  parameters: {
    layout: 'centered',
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

const Template: StoryFn<IconProps> = (args) => <Icon {...args} />;

export const Primary = Template.bind({});
Primary.args = {
  icon: "SaveAlt",
};
