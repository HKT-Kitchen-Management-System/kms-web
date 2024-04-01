import type { Meta, StoryFn } from '@storybook/react';
import SelectInput, { SelectInputProps } from './SelectInput';
import React from 'react';
import { colors } from '@/theme';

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

export const Chip = Template.bind({});
Chip.args = {
  options: [{ label: 'No Response', value: '1', bg: colors.gray }, { label: 'Not Available', value: '2', bg: colors.red }, { label: 'Available', value: '3', bg: colors.success }],
};
