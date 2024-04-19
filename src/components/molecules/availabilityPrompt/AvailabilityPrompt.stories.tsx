import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { AvailabilityPrompt, AvailabilityPromptProps } from '.';
import { fakeOrderCompleteWithEventAndShifts, fakeShiftComplete } from '../../../../types/fake-data1';

export default {
  title: 'Molecules/AvailabilityPrompt',
  component: AvailabilityPrompt,
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<AvailabilityPromptProps> = (args) => <AvailabilityPrompt {...args} />;

const shift = fakeShiftComplete()
const order = fakeOrderCompleteWithEventAndShifts()
export const Primary = Template.bind({});
Primary.args = {
  onSubmit: (accept: boolean) => { },
  shift: shift,
  order: order
};
