import type { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import TextInput, { TextInputProps } from './TextInput';

const meta = {
  title: 'Atoms/TextInput',
  component: TextInput,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} as Meta<typeof TextInput>;

export default meta;

const Template: StoryFn<TextInputProps> = (args) => {
  const [value, setValue] = React.useState('');
  return <TextInput {...args} value={value} setValue={setValue} />;
}


export const Outlined = Template.bind({});
Outlined.args = {
  label: 'Text Input',
  variant: 'outlined',
};

export const Filled = Template.bind({});
Filled.args = {
  label: 'Text Input',
  variant: 'filled',
};

export const Standard = Template.bind({});
Standard.args = {
  label: 'Text Input',
  variant: 'standard',
};

