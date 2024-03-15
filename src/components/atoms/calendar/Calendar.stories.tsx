import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import Calendar, { CalendarProps } from './Calendar';

export default {
  title: 'Atoms/Calendar',
  component: Calendar,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<CalendarProps> = (args) => <Calendar {...args} />;

export const Primary = Template.bind({});
Primary.args = {
  value: null,
  setValue: () => { },
};
