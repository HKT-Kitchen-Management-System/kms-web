import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import TimeInput, { TimeInputProps } from './TimeInput';

export default {
  title: 'Atoms/TimeInput',
  component: TimeInput,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<TimeInputProps> = (args) => <TimeInput {...args} />;

export const Primary = Template.bind({});
Primary.args = {
  value: null,
  setValue: () => { },
};
