import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { Field, FieldProps } from './Field';

export default {
  title: 'Atoms/Field',
  component: Field,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<FieldProps> = (args) => <div className='w-screen'><Field {...args} /></div>

export const Primary = Template.bind({});
Primary.args = {
  label: 'Name',
  value: 'Bob',
  size: 'large',
};

export const Left = Template.bind({});
Left.args = {
  label: 'Name',
  left: true,
  value: 'Bob',
  size: 'large',
};

export const Disabled = Template.bind({});
Disabled.args = {
  label: 'Name',
  left: true,
  value: 'Bob',
  size: 'large',
  disabled: true,
};
