import type { Meta, StoryFn } from '@storybook/react';
import SelectInput, { SelectInputProps } from './SelectInput';
import React from 'react';

const meta = {
  title: 'Atoms/SelectInput',
  component: SelectInput,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} as Meta<typeof SelectInput>;

export default meta;


const Template: StoryFn<SelectInputProps> = (args) => {
  const [value, setValue] = React.useState('1');
  return <SelectInput {...args} value={value} setValue={setValue} />;
}


export const Outlined = Template.bind({});
Outlined.args = {
  label: 'Text Input',
  options: [{ label: 'Option 1', value: '1' }, { label: 'Option 2', value: '2' }],
};
