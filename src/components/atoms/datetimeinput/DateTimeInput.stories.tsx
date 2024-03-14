import type { Meta, StoryFn, StoryObj } from '@storybook/react';
import React from 'react';
import DateTimeInput, { DateTimeInputProps } from './DateTimeInput';
import { useForm } from 'react-hook-form';
import { DatePickerProps } from '@mui/x-date-pickers';

const meta = {
  title: 'Atoms/DateTimeInput',
  component: DateTimeInput,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} as Meta<typeof DateTimeInput>;

export default meta;
type Story = StoryObj<typeof meta>;
// const { register, handleSubmit, formState: { errors } } = useForm();
//
const InlineTemplate: StoryFn<DateTimeInputProps> = (args) => {
  const [value, setValue] = React.useState('');
  return <DateTimeInput {...args} value={value} setValue={setValue} />;
}

export const Default: Story = {
  args: {
    label: 'Date and Time Input',
    name: 'dateTimeInput',
    //@ts-ignore
    register: () => { },
  },
};


export const Inline = InlineTemplate.bind({});
Inline.args = {
  type: 'inline',
  label: 'Date and Time Input',
};

